import type { ReactNode } from "react";

// A small renderer for long-form pages: ## and ### headings (with optional {#id}), > quotations,
// | tables |, "- " and "1. " lists, paragraphs, *italic*, **bold** and [links](/path). No HTML.

function inline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const token = match[0];
    if (token.startsWith("[")) {
      const m = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/)!;
      parts.push(
        <a key={key++} href={m[2]} className="text-lapis-deep underline decoration-gold/50 hover:text-ruby">
          {inline(m[1])}
        </a>,
      );
    } else if (token.startsWith("**")) parts.push(<strong key={key++} className="text-lapis-deep">{token.slice(2, -2)}</strong>);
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

function heading(text: string) {
  const m = text.match(/^(.*?)\s*\{#([\w-]+)\}$/);
  return m ? { text: m[1], id: m[2] } : { text, id: undefined };
}

export function RichMarkdown({ source }: { source: string }) {
  const blocks = source
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);
  return (
    <div>
      {blocks.map((block, i) => {
        if (block.startsWith("### ")) {
          const h = heading(block.slice(4));
          return (
            <h3 key={i} id={h.id} className="mt-10 scroll-mt-28 font-serif text-2xl text-lapis-deep">
              {inline(h.text)}
            </h3>
          );
        }
        if (block.startsWith("## ")) {
          const h = heading(block.slice(3));
          return (
            <h2 key={i} id={h.id} className="mt-16 scroll-mt-28 border-t border-gold/30 pt-10 font-serif text-3xl md:text-4xl text-lapis-deep">
              {inline(h.text)}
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
              className="mt-6 border-l-2 border-gold bg-parchment px-5 py-4 font-serif text-xl leading-relaxed text-lapis-deep"
            >
              {inline(text)}
            </blockquote>
          );
        }
        if (block.startsWith("- ") || /^\d+\.\s/.test(block)) {
          const ordered = /^\d+\.\s/.test(block);
          const items = block
            .split(/\n(?=- |\d+\.\s)/)
            .map((item) => item.replace(/^(- |\d+\.\s)/, "").replace(/\n\s*/g, " "));
          const Tag = ordered ? "ol" : "ul";
          return (
            <Tag
              key={i}
              className={`mt-4 space-y-2 pl-6 text-lg leading-relaxed text-stone ${ordered ? "list-decimal" : "list-disc"} marker:text-gold`}
            >
              {items.map((item, ii) => (
                <li key={ii}>{inline(item)}</li>
              ))}
            </Tag>
          );
        }
        if (block.startsWith("|")) {
          const rows = block.split("\n").filter((row) => !/^\|\s*:?-/.test(row));
          const [head, ...body] = rows;
          return (
            <div key={i} className="mt-6 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr>
                    {cells(head).map((cell, ci) => (
                      <th key={ci} className="border-b border-gold/40 px-3 py-2 font-serif text-base text-lapis-deep">
                        {inline(cell)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {body.map((row, ri) => (
                    <tr key={ri} className="align-top">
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

// Section list for a page's contents box: every "## Title {#id}" heading.
export function markdownSections(source: string) {
  return [...source.matchAll(/^## (.*?)\s*\{#([\w-]+)\}\s*$/gm)].map((m) => ({ title: m[1].replace(/\*/g, ""), id: m[2] }));
}
