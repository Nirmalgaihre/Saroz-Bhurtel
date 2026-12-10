import React from 'react';

function renderInlineSegments(text: string): React.ReactNode[] {
  // Supports **bold** and [label](https://...) safely without dangerouslySetInnerHTML
  const parts: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|\[[^\]]+\]\((https?:\/\/[^)]+)\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={keyIdx++} className="font-semibold text-slate-900">
          {token.slice(2, -2)}
        </strong>
      );
    } else {
      const linkMatch = /^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/.exec(token);
      if (linkMatch) {
        parts.push(
          <a
            key={keyIdx++}
            href={linkMatch[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#003366] underline underline-offset-4 hover:text-[#1D4ED8] transition-colors"
          >
            {linkMatch[1]}
          </a>
        );
      } else {
        parts.push(token);
      }
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

export function RichText({ content }: { content: string }) {
  const blocks = content.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);

  return (
    <div className="space-y-5 text-[16px] leading-[1.75] text-slate-700">
      {blocks.map((block, index) => {
        if (block.startsWith('### ')) {
          return (
            <h3 key={index} className="text-xl font-bold text-slate-900 pt-2">
              {block.slice(4)}
            </h3>
          );
        }
        if (block.startsWith('## ')) {
          return (
            <h2 key={index} className="text-2xl font-bold text-slate-900 pt-3">
              {block.slice(3)}
            </h2>
          );
        }
        const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
        if (lines.length > 0 && lines.every((l) => l.startsWith('- ') || l.startsWith('* '))) {
          return (
            <ul key={index} className="list-disc pl-6 space-y-2 text-slate-700">
              {lines.map((line, li) => (
                <li key={li}>{renderInlineSegments(line.slice(2))}</li>
              ))}
            </ul>
          );
        }
        return <p key={index}>{renderInlineSegments(block)}</p>;
      })}
    </div>
  );
}
