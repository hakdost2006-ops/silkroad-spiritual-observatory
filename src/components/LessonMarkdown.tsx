import type { ReactNode } from "react";

// A small renderer for lesson text: ## headings, > quotations, | tables |,
// paragraphs, *italic* and **bold**. Enough for course lessons; no HTML.

function inline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const token = match[0];
    if (token.startsWith("**")) parts.push(<strong key={key++}>{token.slice(2, -2)}</strong>);
    else parts.push(<em key={key++}>{token.slice(1, -1)}</em>);
    last = match.index + token.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function cells(row: string) {
  return row
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

export function LessonMarkdown({ source }: { source: string }) {
  const blocks = source.split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean);
  return (
    <div>
      {blocks.map((block, i) => {
        if (block.startsWith("## ")) {
          return (
            <h2 key={i} className="mt-12 font-serif text-3xl text-lapis-deep">
              {inline(block.slice(3))}
            </h2>
          );
        }
        if (block.startsWith(">")) {
          const text = block
            .split("\n")
            .map((line) => line.replace(/^>\s?/, ""))
            .join(" ");
          return (
            <blockquote
              key={i}
              className="mt-5 border-l-2 border-gold bg-parchment px-5 py-4 font-serif text-xl leading-relaxed text-lapis-deep"
            >
              {inline(text)}
            </blockquote>
          );
        }
        if (block.startsWith("|")) {
          const rows = block.split("\n").filter((row) => !/^\|\s*-/.test(row));
          const [head, ...body] = rows;
          return (
            <div key={i} className="mt-6 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr>
                    {cells(head).map((cell) => (
                      <th key={cell} className="border-b border-gold/40 px-3 py-2 font-serif text-base text-lapis-deep">
                        {inline(cell)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {body.map((row) => (
                    <tr key={row}>
                      {cells(row).map((cell, ci) => (
                        <td key={ci} className="border-b border-gold/20 px-3 py-2 text-stone">
                          {inline(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        return (
          <p key={i} className="mt-4 text-lg leading-relaxed text-stone">
            {inline(block.replace(/\n/g, " "))}
          </p>
        );
      })}
    </div>
  );
}
