import { createClient } from '@libsql/client';
import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

// Read env variables manually from .env.local if not in process.env
const envPath = path.join(process.cwd(), '.env.local');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const [k, ...v] = trimmed.split('=');
    if (k && v.length) process.env[k.trim()] = v.join('=').trim();
  }
}

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;

if (!url || !authToken) {
  console.error('Missing TURSO_DATABASE_URL or TURSO_AUTH_TOKEN');
  process.exit(1);
}

const localDbPath = path.join(process.cwd(), 'data', 'exam.db');
if (!fs.existsSync(localDbPath)) {
  console.error('Local database not found at:', localDbPath);
  process.exit(1);
}

const localDb = new Database(localDbPath);
const turso = createClient({ url, authToken });

async function withRetry(fn, desc, maxRetries = 5) {
  let attempt = 0;
  while (attempt < maxRetries) {
    try {
      return await fn();
    } catch (err) {
      attempt++;
      if (attempt >= maxRetries) {
        console.error(`\nFailed permanently on ${desc}:`, err.message || err);
        throw err;
      }
      const backoff = attempt * 1500;
      console.warn(`\n  Warning: ${desc} failed (attempt ${attempt}/${maxRetries}): ${err.message || 'Error'}. Retrying in ${backoff}ms...`);
      await new Promise(r => setTimeout(r, backoff));
    }
  }
}

async function sync() {
  console.log('Connecting to Turso at:', url);

  // 1. Create tables
  await withRetry(async () => {
    await turso.execute(`
      CREATE TABLE IF NOT EXISTS subjects (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        slug TEXT NOT NULL UNIQUE,
        code TEXT NOT NULL,
        description TEXT
      );
    `);
    await turso.execute(`
      CREATE TABLE IF NOT EXISTS lectures (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        subject_id INTEGER NOT NULL REFERENCES subjects(id),
        number INTEGER NOT NULL,
        title TEXT NOT NULL
      );
    `);
    await turso.execute(`
      CREATE TABLE IF NOT EXISTS questions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        lecture_id INTEGER NOT NULL REFERENCES lectures(id),
        type TEXT NOT NULL CHECK(type IN ('mcq','short','long','code','math')),
        stem TEXT NOT NULL,
        options TEXT,
        correct TEXT,
        explanation TEXT,
        urdu_answer TEXT,
        image_url TEXT,
        marks INTEGER DEFAULT 1,
        time_minutes INTEGER DEFAULT 1,
        question_category TEXT DEFAULT 'lecture'
      );
    `);
    await turso.execute(`
      CREATE TABLE IF NOT EXISTS progress (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        session_id TEXT NOT NULL,
        question_id INTEGER NOT NULL REFERENCES questions(id),
        answered TEXT,
        is_correct INTEGER,
        attempted_at TEXT DEFAULT (datetime('now'))
      );
    `);
    await turso.execute(`
      CREATE TABLE IF NOT EXISTS lecture_lessons (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        lecture_id INTEGER NOT NULL UNIQUE REFERENCES lectures(id),
        duration_minutes INTEGER DEFAULT 35,
        lesson_json TEXT NOT NULL,
        updated_at TEXT DEFAULT (datetime('now'))
      );
    `);
    await turso.execute(`
      CREATE TABLE IF NOT EXISTS study_progress (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        client_id TEXT NOT NULL,
        lecture_id INTEGER NOT NULL REFERENCES lectures(id),
        lang TEXT DEFAULT 'roman',
        current_step INTEGER DEFAULT 0,
        xp INTEGER DEFAULT 0,
        seconds_spent INTEGER DEFAULT 0,
        completed_segments TEXT DEFAULT '[]',
        task_answers TEXT DEFAULT '{}',
        final_quiz_answers TEXT DEFAULT '{}',
        bookmarks TEXT DEFAULT '[]',
        notes_json TEXT DEFAULT '{}',
        show_summary INTEGER DEFAULT 0,
        updated_at TEXT DEFAULT (datetime('now')),
        UNIQUE(client_id, lecture_id)
      );
    `);
    await turso.execute(`
      CREATE TABLE IF NOT EXISTS student_reviews (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        subject_id INTEGER NOT NULL REFERENCES subjects(id),
        review_number INTEGER NOT NULL,
        term_group TEXT NOT NULL,
        exam_term TEXT NOT NULL,
        course_variant TEXT DEFAULT 'CS403',
        review_date TEXT,
        reviewer_name TEXT,
        pdf_pages TEXT,
        difficulty TEXT,
        summary_json TEXT NOT NULL
      );
    `);
    await turso.execute(`
      CREATE TABLE IF NOT EXISTS student_review_questions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        subject_id INTEGER NOT NULL REFERENCES subjects(id),
        exam_term TEXT NOT NULL,
        term_group TEXT NOT NULL,
        type TEXT NOT NULL CHECK(type IN ('mcq','short','long')),
        stem TEXT NOT NULL,
        options TEXT,
        correct TEXT NOT NULL,
        explanation TEXT,
        urdu_answer TEXT,
        source_refs TEXT,
        marks INTEGER DEFAULT 1,
        time_minutes INTEGER DEFAULT 1
      );
    `);
  }, 'Initialize tables');

  console.log('Tables initialized in Turso.');

  // 2. Fetch local rows
  const subjects = localDb.prepare('SELECT * FROM subjects ORDER BY id').all();
  const lectures = localDb.prepare('SELECT * FROM lectures ORDER BY id').all();
  const questions = localDb.prepare('SELECT * FROM questions ORDER BY id').all();

  console.log(`Local DB Stats: ${subjects.length} subjects, ${lectures.length} lectures, ${questions.length} questions.`);

  // 3. Sync subjects in a batch
  console.log('Syncing subjects...');
  const subjectStatements = subjects.map(s => ({
    sql: `INSERT INTO subjects (id, name, slug, code, description) 
          VALUES (?, ?, ?, ?, ?) 
          ON CONFLICT(id) DO UPDATE SET name=excluded.name, slug=excluded.slug, code=excluded.code, description=excluded.description`,
    args: [s.id, s.name, s.slug, s.code, s.description]
  }));
  await withRetry(() => turso.batch(subjectStatements, 'write'), 'Sync subjects');

  // 4. Sync lectures in batches
  console.log('Syncing lectures...');
  const lecBatchSize = 40;
  for (let i = 0; i < lectures.length; i += lecBatchSize) {
    const chunk = lectures.slice(i, i + lecBatchSize);
    const statements = chunk.map(l => ({
      sql: `INSERT INTO lectures (id, subject_id, number, title) 
            VALUES (?, ?, ?, ?) 
            ON CONFLICT(id) DO UPDATE SET subject_id=excluded.subject_id, number=excluded.number, title=excluded.title`,
      args: [l.id, l.subject_id, l.number, l.title]
    }));
    await withRetry(() => turso.batch(statements, 'write'), `Sync lectures chunk ${i + 1}-${i + chunk.length}`);
  }

  // 5. Sync questions in batches
  console.log('Syncing questions in batches...');
  const batchSize = 40;
  for (let i = 0; i < questions.length; i += batchSize) {
    const chunk = questions.slice(i, i + batchSize);
    const statements = chunk.map(q => ({
      sql: `INSERT INTO questions (id, lecture_id, type, stem, options, correct, explanation, urdu_answer, image_url, marks, time_minutes, question_category)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(id) DO UPDATE SET 
              lecture_id=excluded.lecture_id, type=excluded.type, stem=excluded.stem, 
              options=excluded.options, correct=excluded.correct, explanation=excluded.explanation, 
              urdu_answer=excluded.urdu_answer, image_url=excluded.image_url, marks=excluded.marks, 
              time_minutes=excluded.time_minutes, question_category=excluded.question_category`,
      args: [
        q.id, q.lecture_id, q.type, q.stem, q.options, q.correct,
        q.explanation, q.urdu_answer, q.image_url, q.marks ?? 1,
        q.time_minutes ?? 1, q.question_category ?? 'lecture'
      ]
    }));

    await withRetry(
      () => turso.batch(statements, 'write'),
      `Sync questions batch ${Math.floor(i / batchSize) + 1}`
    );
    process.stdout.write(`  Uploaded ${Math.min(i + batchSize, questions.length)} / ${questions.length} questions...\r`);
    await new Promise(r => setTimeout(r, 50));
  }

  console.log('\nSyncing interactive lecture lessons...');
  const hasLocalLessons = localDb.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='lecture_lessons'").get();
  if (hasLocalLessons) {
    const lessons = localDb.prepare('SELECT * FROM lecture_lessons ORDER BY id').all();
    if (lessons.length > 0) {
      const lessonStatements = lessons.map(ll => ({
        sql: `INSERT INTO lecture_lessons (id, lecture_id, duration_minutes, lesson_json, updated_at)
              VALUES (?, ?, ?, ?, ?)
              ON CONFLICT(lecture_id) DO UPDATE SET
                duration_minutes=excluded.duration_minutes,
                lesson_json=excluded.lesson_json,
                updated_at=excluded.updated_at`,
        args: [ll.id, ll.lecture_id, ll.duration_minutes, ll.lesson_json, ll.updated_at]
      }));
      await withRetry(() => turso.batch(lessonStatements, 'write'), 'Sync lecture_lessons');
      console.log(`  Synced ${lessons.length} interactive lecture lessons.`);
    }
  }

  console.log('\nSyncing student reviews & review questions...');
  const hasLocalReviews = localDb.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='student_reviews'").get();
  if (hasLocalReviews) {
    const reviews = localDb.prepare('SELECT * FROM student_reviews ORDER BY id').all();
    await withRetry(() => turso.execute('DELETE FROM student_reviews'), 'Clear student_reviews');
    for (let i = 0; i < reviews.length; i += 30) {
      const chunk = reviews.slice(i, i + 30);
      const stmts = chunk.map(r => ({
        sql: `INSERT INTO student_reviews (id, subject_id, review_number, term_group, exam_term, course_variant, review_date, reviewer_name, pdf_pages, difficulty, summary_json)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [r.id, r.subject_id, r.review_number, r.term_group, r.exam_term, r.course_variant, r.review_date, r.reviewer_name, r.pdf_pages, r.difficulty, r.summary_json]
      }));
      await withRetry(() => turso.batch(stmts, 'write'), `Sync student_reviews chunk ${i + 1}`);
    }
    console.log(`  Synced ${reviews.length} student review entries.`);
  }

  const hasLocalRevQs = localDb.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='student_review_questions'").get();
  if (hasLocalRevQs) {
    const rqs = localDb.prepare('SELECT * FROM student_review_questions ORDER BY id').all();
    await withRetry(() => turso.execute('DELETE FROM student_review_questions'), 'Clear student_review_questions');
    for (let i = 0; i < rqs.length; i += 30) {
      const chunk = rqs.slice(i, i + 30);
      const stmts = chunk.map(q => ({
        sql: `INSERT INTO student_review_questions (id, subject_id, exam_term, term_group, type, stem, options, correct, explanation, urdu_answer, source_refs, marks, time_minutes)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [q.id, q.subject_id, q.exam_term, q.term_group, q.type, q.stem, q.options, q.correct, q.explanation, q.urdu_answer, q.source_refs, q.marks ?? 1, q.time_minutes ?? 1]
      }));
      await withRetry(() => turso.batch(stmts, 'write'), `Sync student_review_questions chunk ${i + 1}`);
    }
    console.log(`  Synced ${rqs.length} student review questions.`);
  }

  console.log('\nVerifying Turso row counts...');
  const subCount = await withRetry(() => turso.execute('SELECT COUNT(*) as c FROM subjects'), 'Verify subjects');
  const lecCount = await withRetry(() => turso.execute('SELECT COUNT(*) as c FROM lectures'), 'Verify lectures');
  const qCount = await withRetry(() => turso.execute('SELECT COUNT(*) as c FROM questions'), 'Verify questions');

  console.log(`Turso Status:
  - Subjects: ${subCount.rows[0].c}
  - Lectures: ${lecCount.rows[0].c}
  - Questions: ${qCount.rows[0].c}
  Sync completed successfully!`);
}

sync().catch(err => {
  console.error('Sync failed:', err);
  process.exit(1);
});
