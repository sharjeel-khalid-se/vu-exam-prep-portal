'use client';

import React from 'react';
import MathText from '@/app/MathText';

interface StudyFormattedTextProps {
  text: string;
  className?: string;
}

const HAS_HTML_TAG = /<\/?(?:p|ul|ol|li|strong|b|em|i|table|thead|tbody|tr|th|td|br|div|h[1-6])\b/i;

/**
 * Renders inline formatting (**bold**, `code`, and KaTeX math via MathText)
 * without requiring raw HTML in lesson strings.
 */
function InlineFormatted({ text }: { text: string }) {
  // Split by **bold** or `code` tokens while keeping math expressions intact
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={idx} className="font-bold text-slate-900">
              <MathText text={part.slice(2, -2)} as="span" />
            </strong>
          );
        }
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code
              key={idx}
              className="px-1.5 py-0.5 mx-0.5 rounded-md bg-slate-200/70 text-violet-900 font-mono text-[0.88em] font-semibold"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <MathText key={idx} text={part} as="span" />;
      })}
    </>
  );
}

/**
 * Splits a lead-in label like "Interpersonal: Figurehead..." or "Strategic/Top Managers — ..."
 * so the key term stands out cleanly.
 */
function ItemContent({ text }: { text: string }) {
  const colonIdx = text.indexOf(':');
  if (colonIdx > 1 && colonIdx <= 42 && !text.slice(0, colonIdx).includes('http')) {
    const label = text.slice(0, colonIdx).trim();
    const rest = text.slice(colonIdx + 1).trim();
    if (rest.length > 0 && !label.includes('**')) {
      return (
        <span>
          <strong className="font-extrabold text-slate-900">{label}:</strong>{' '}
          <InlineFormatted text={rest} />
        </span>
      );
    }
  }
  return <InlineFormatted text={text} />;
}

/**
 * Pre-processes single-line numbered sequences like "1) Foo... 2) Bar... 3) Baz..."
 * into separate lines so they render as structured list items instead of a wall of text.
 */
function normalizeTextLines(raw: string): string[] {
  let normalized = raw.replace(/\r\n/g, '\n').trim();
  // Break inline "1) ... 2) ... 3) ..." if all crammed on one line
  if (!normalized.includes('\n') && /(?:^|\s)1\)\s+/.test(normalized) && /\s2\)\s+/.test(normalized)) {
    normalized = normalized.replace(/\s+(?=\d+\)\s+)/g, '\n');
  }
  return normalized
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
}

type ParsedBlock =
  | { kind: 'numbered'; num: string; text: string }
  | { kind: 'bullet'; text: string }
  | { kind: 'paragraph'; text: string };

function parseBlocks(raw: string): ParsedBlock[] {
  const lines = normalizeTextLines(raw);
  return lines.map((line) => {
    const numMatch = line.match(/^(\d+)[.)]\s+(.+)$/);
    if (numMatch) {
      return { kind: 'numbered', num: numMatch[1], text: numMatch[2].trim() };
    }
    const bulletMatch = line.match(/^(?:[-*•]|->)\s+(.+)$/);
    if (bulletMatch) {
      return { kind: 'bullet', text: bulletMatch[1].trim() };
    }
    return { kind: 'paragraph', text: line };
  });
}

export default function StudyFormattedText({ text, className = '' }: StudyFormattedTextProps) {
  if (!text || !text.trim()) return null;

  // If the string already uses explicit HTML markup, let MathText render it with clean prose spacing
  if (HAS_HTML_TAG.test(text)) {
    return (
      <div className={`text-[15px] leading-[1.75] text-slate-800 space-y-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1 [&_strong]:text-slate-900 ${className}`}>
        <MathText text={text} as="div" />
      </div>
    );
  }

  const blocks = parseBlocks(text);

  // Group consecutive list items for clean vertical spacing
  const rendered: React.ReactNode[] = [];
  let i = 0;

  while (i < blocks.length) {
    const b = blocks[i];

    if (b.kind === 'numbered') {
      const items: { num: string; text: string }[] = [];
      while (i < blocks.length && blocks[i].kind === 'numbered') {
        const curr = blocks[i] as { kind: 'numbered'; num: string; text: string };
        items.push({ num: curr.num, text: curr.text });
        i++;
      }
      rendered.push(
        <div key={`num-group-${i}`} className="space-y-2 my-1">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 rounded-xl bg-white/90 border border-slate-200/80 px-3.5 py-2.5 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
            >
              <span className="w-6 h-6 rounded-lg bg-violet-100 border border-violet-200 text-violet-800 text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                {item.num}
              </span>
              <div className="text-sm sm:text-[15px] leading-[1.65] text-slate-800 flex-1">
                <ItemContent text={item.text} />
              </div>
            </div>
          ))}
        </div>
      );
      continue;
    }

    if (b.kind === 'bullet') {
      const items: string[] = [];
      while (i < blocks.length && blocks[i].kind === 'bullet') {
        items.push((blocks[i] as { kind: 'bullet'; text: string }).text);
        i++;
      }
      rendered.push(
        <ul key={`bul-group-${i}`} className="space-y-2 my-1">
          {items.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-[1.65] text-slate-800"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-violet-500 shrink-0 mt-2.5" />
              <div className="flex-1">
                <ItemContent text={item} />
              </div>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    rendered.push(
      <p key={`p-${i}`} className="text-sm sm:text-[15px] leading-[1.75] text-slate-800">
        <ItemContent text={b.text} />
      </p>
    );
    i++;
  }

  return <div className={`space-y-2.5 ${className}`}>{rendered}</div>;
}
