import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "../components/ui-primitives";
import { publishedArticles } from "../data/journal";

export const Route = createFileRoute("/journal/")({
  head: () => ({
    meta: [
      { title: "Journal — Sufi Atlas" },
      {
        name: "description",
        content:
          "New research every week on the masters, schools, texts and history of Central Asian Sufism.",
      },
      { property: "og:title", content: "Sufi Atlas Journal" },
    ],
  }),
  component: JournalIndex,
});

export function formatJournalDate(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function JournalIndex() {
  const [lead, ...rest] = publishedArticles;
  return (
    <div>
      <PageHeader
        eyebrow="Journal"
        title="New research from the Atlas"
        intro="Short, sourced articles on the masters, schools, texts and history of Central Asian Sufism, and on what they can still teach. A new article every week."
      />
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        {lead && (
          <Link
            to="/journal/$slug"
            params={{ slug: lead.slug }}
            className="group block border border-gold/30 bg-lapis-deep p-8 text-ivory transition-colors hover:bg-lapis md:p-12"
          >
            <div className="text-[10px] uppercase tracking-[0.26em] text-gold">
              {lead.category} · {formatJournalDate(lead.date)}
            </div>
            <h2 className="mt-3 max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
              {lead.title}
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ivory/75">{lead.dek}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm text-gold-soft">
              Read · {lead.readingMinutes} min
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        )}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((article) => (
            <Link
              key={article.slug}
              to="/journal/$slug"
              params={{ slug: article.slug }}
              className="group flex flex-col border border-gold/25 bg-card p-6 transition-colors hover:border-gold"
            >
              <div className="text-[10px] uppercase tracking-[0.24em] text-gold">
                {article.category} · {formatJournalDate(article.date)}
              </div>
              <h3 className="mt-3 font-serif text-2xl leading-tight text-lapis-deep">
                {article.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-stone">{article.dek}</p>
              <span className="mt-4 text-xs uppercase tracking-[0.2em] text-stone">
                {article.readingMinutes} min read
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
