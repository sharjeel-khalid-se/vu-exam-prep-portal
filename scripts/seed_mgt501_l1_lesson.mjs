import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const examPortalDir = fs.existsSync(path.join(process.cwd(), 'data', 'exam.db'))
  ? process.cwd()
  : path.join(process.cwd(), 'exam-portal');

const dbPath = path.join(examPortalDir, 'data', 'exam.db');
const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS lecture_lessons (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    lecture_id INTEGER NOT NULL UNIQUE REFERENCES lectures(id),
    duration_minutes INTEGER DEFAULT 35,
    lesson_json TEXT NOT NULL,
    updated_at TEXT DEFAULT (datetime('now'))
  );
`);

const lessonModUrl = pathToFileURL(
  path.join(examPortalDir, 'lib', 'lessons', 'mgt501', 'lecture-1.ts')
).href;
const { mgt501Lecture1 } = await import(lessonModUrl);

const lec = db.prepare(`
  SELECT l.id
  FROM lectures l
  JOIN subjects s ON l.subject_id = s.id
  WHERE s.slug = ? AND l.number = ?
`).get(mgt501Lecture1.subjectSlug, mgt501Lecture1.lectureNumber);

if (!lec) {
  throw new Error('Target lecture MGT501 Lecture 1 not found in database');
}

db.prepare(`
  INSERT INTO lecture_lessons (lecture_id, duration_minutes, lesson_json, updated_at)
  VALUES (?, ?, ?, datetime('now'))
  ON CONFLICT(lecture_id) DO UPDATE SET
    duration_minutes = excluded.duration_minutes,
    lesson_json = excluded.lesson_json,
    updated_at = datetime('now')
`).run(lec.id, mgt501Lecture1.durationMinutes, JSON.stringify(mgt501Lecture1));

db.pragma('wal_checkpoint(TRUNCATE)');
db.close();

console.log(`Seeded interactive lesson for ${mgt501Lecture1.subjectSlug} Lecture ${mgt501Lecture1.lectureNumber} (lecture_id=${lec.id}).`);
