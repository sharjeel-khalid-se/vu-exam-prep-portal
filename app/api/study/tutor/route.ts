import { NextResponse } from 'next/server';

interface BilingualText {
  roman: string;
  en: string;
}

interface TutorRequestBody {
  lang?: 'roman' | 'en';
  intent?:
    | 'explain_again'
    | 'another_example'
    | 'simpler'
    | 'why_important'
    | 'real_life'
    | 'visual'
    | 'test_me'
    | 'compare'
    | 'custom';
  question?: string;
  subjectCode?: string;
  lectureNumber?: number;
  segment?: {
    title?: BilingualText;
    hook?: BilingualText;
    simpleExplanation?: BilingualText;
    realWorldExample?: BilingualText;
    quickRecap?: BilingualText;
    teacherTalk?: BilingualText[];
    keyTerm?: { term: string; meaning: BilingualText };
    callout?: { label: BilingualText; body: BilingualText };
    visualCaption?: BilingualText;
  };
  revisionItems?: { category: string; title: BilingualText; detail: BilingualText }[];
}

function pick(b: BilingualText | undefined, lang: 'roman' | 'en'): string {
  if (!b) return '';
  return lang === 'roman' ? b.roman : b.en;
}

function buildGroundedTutorReply(body: TutorRequestBody): string {
  const lang = body.lang === 'en' ? 'en' : 'roman';
  const seg = body.segment ?? {};
  const title = pick(seg.title, lang) || 'This Topic';
  const talk = [
    pick(seg.simpleExplanation, lang),
    ...(seg.teacherTalk ?? []).map((t) => pick(t, lang)),
  ]
    .filter(Boolean)
    .join(' ');
  const hook = pick(seg.hook, lang);
  const example = pick(seg.realWorldExample, lang);
  const recap = pick(seg.quickRecap, lang);
  const callout = seg.callout ? `${pick(seg.callout.label, lang)}: ${pick(seg.callout.body, lang)}` : '';
  const keyTermText = seg.keyTerm ? `${seg.keyTerm.term} — ${pick(seg.keyTerm.meaning, lang)}` : '';
  const rev = (body.revisionItems ?? []).slice(0, 3);

  const intent = body.intent ?? 'custom';

  if (intent === 'explain_again') {
    if (lang === 'roman') {
      return `Bilkul! "${title}" ko ek baar phir step-by-step dekhte hain:\n\n1) Bunyadi baat: ${talk || callout}\n2) Yaad rakhne wala point: ${recap || keyTermText || 'Har hissay ko uske maqsad se jor kar samjhein.'}`;
    }
    return `Of course! Let's walk through "${title}" again step by step:\n\n1) Core idea: ${talk || callout}\n2) Key takeaway: ${recap || keyTermText || 'Focus on how each component fulfills its goal.'}`;
  }

  if (intent === 'simpler') {
    const shortSentence = (talk || callout || recap).split(/[.!?]/)[0]?.trim();
    if (lang === 'roman') {
      return `Chalein bilkul aasan alfaaz mein samajhte hain:\n\n"${title}" ka seedha matlab yeh hai ke: ${shortSentence || title}.\n\nSochain jaise aap apni rozmarra zindagi mein ek team ya system chalate hain — ${example || hook || 'har cheez ka apna clear role hota hai taake kaam bina confusion ke poora ho.'}`;
    }
    return `Here is the simplest way to think about "${title}":\n\nIn plain terms: ${shortSentence || title}.\n\nThink of it like organizing everyday life: ${example || hook || 'every piece has one clear job so the whole system works smoothly.'}`;
  }

  if (intent === 'another_example' || intent === 'real_life') {
    if (lang === 'roman') {
      return `Real-life example dekhein:\n\n${example || hook || `Farz karein aap ek local tech startup ya university cafe chala rahe hain jahan "${title}" apply hota hai.`}\n\nIs misaal mein aap saaf dekh sakte hain ke jab ${keyTermText || 'sahi principles'} follow hon to waqt aur resources dono bachte hain.`;
    }
    return `Here is a grounded real-world example for "${title}":\n\n${example || hook || `Picture running a university cafeteria or local tech team where "${title}" governs daily decisions.`}\n\nNotice how ${keyTermText || 'applying this concept properly'} prevents wasted effort and keeps outcomes consistent.`;
  }

  if (intent === 'why_important') {
    if (lang === 'roman') {
      return `Yeh topic exam aur practical life dono ke liye kyun important hai?\n\n• Exam Point: ${callout || rev[0]?.detail.roman || 'Is topic se MCQs aur 3/5 marks ke scenario questions aksar aate hain.'}\n• Practical Value: ${recap || 'Isay samajhne se aap real systems mein aane wali ghaltiyon ko pehle hi pakar sakte hain.'}`;
    }
    return `Why does "${title}" matter for both exams and real practice?\n\n• Exam Relevance: ${callout || rev[0]?.detail.en || 'Frequently tested through MCQs and 3/5-mark scenario questions.'}\n• Real Practice: ${recap || 'Helps you spot design/management mistakes early before they turn costly.'}`;
  }

  if (intent === 'visual') {
    const caption = pick(seg.visualCaption, lang);
    if (lang === 'roman') {
      return `Visual Breakdown of "${title}":\n\n${caption ? `Diagram Focus: ${caption}\n\n` : ''}Isay 3 visual steps mein dekhein:\n[Step 1: Input / Trigger] -> [Step 2: Core Process (${seg.keyTerm?.term || title})] -> [Step 3: Outcome / Feedback]\n\nDiagram ke upar Expand button dabaa kar aap poori tasveer zoom kar ke bhi dekh sakte hain!`;
    }
    return `Visual Breakdown of "${title}":\n\n${caption ? `Diagram Focus: ${caption}\n\n` : ''}Picture it in 3 linked blocks:\n[1. Input / Cause] -> [2. Core Mechanism (${seg.keyTerm?.term || title})] -> [3. Result / Feedback]\n\nTip: Click the Expand button on the lesson diagram to inspect labels full-screen!`;
  }

  if (intent === 'test_me') {
    const r = rev[0];
    if (lang === 'roman') {
      return `Chalein quick oral test! Apne aap se yeh sawal poochein:\n\nSawal: "${r ? r.title.roman : title}" ko apne alfaaz mein 1 line mein kaise define kareinge?\n\nApna jawab dimagh mein bolein, phir check karein:\n-> Model Answer: ${r ? r.detail.roman : recap || talk.slice(0, 180)}`;
    }
    return `Let's test your understanding right now!\n\nQuestion: How would you explain "${r ? r.title.en : title}" to a friend in one crisp sentence?\n\nThink for 5 seconds, then compare:\n-> Key Answer: ${r ? r.detail.en : recap || talk.slice(0, 180)}`;
  }

  if (intent === 'compare') {
    if (rev.length >= 2) {
      if (lang === 'roman') {
        return `Is lecture ke do aham concepts ka farq dekhein:\n\n1) ${rev[0].title.roman}: ${rev[0].detail.roman}\n2) ${rev[1].title.roman}: ${rev[1].detail.roman}\n\nExam mein aksar in dono ke darmiyan comparison ya true/false poocha jata hai.`;
      }
      return `Comparing two core concepts from this lesson:\n\n1) ${rev[0].title.en}: ${rev[0].detail.en}\n2) ${rev[1].title.en}: ${rev[1].detail.en}\n\nNotice how each serves a distinct role in the lecture.`;
    }
  }

  // Custom question matching keywords against segment + revisionItems
  const q = (body.question ?? '').trim().toLowerCase();
  const matchedRev = (body.revisionItems ?? []).find(
    (item) =>
      item.title.en.toLowerCase().includes(q) ||
      item.title.roman.toLowerCase().includes(q) ||
      q.split(/\s+/).some((w) => w.length > 3 && (item.detail.en.toLowerCase().includes(w) || item.detail.roman.toLowerCase().includes(w)))
  );

  if (matchedRev) {
    if (lang === 'roman') {
      return `Aap ke sawal ke mutabiq "${matchedRev.title.roman}" ka matlab yeh hai:\n\n${matchedRev.detail.roman}\n\nAgar mazeed detail chahiye ho to "Give example" ya "Simpler words" button dabaa dein!`;
    }
    return `Regarding "${matchedRev.title.en}":\n\n${matchedRev.detail.en}\n\nTap "Another example" or "Simpler words" if you'd like a deeper walk-through!`;
  }

  if (lang === 'roman') {
    return `Is topic ("${title}") ke hawale se aap ka sawal bohat acha hai:\n\n${talk || callout || recap}\n\n${keyTermText ? `Key Definition: ${keyTermText}` : ''}`;
  }
  return `Great question about "${title}":\n\n${talk || callout || recap}\n\n${keyTermText ? `Key Definition: ${keyTermText}` : ''}`;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as TutorRequestBody;
    const reply = buildGroundedTutorReply(body);
    return NextResponse.json({ reply });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Tutor error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
