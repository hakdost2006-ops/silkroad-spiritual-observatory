import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { NewsletterBox } from "../components/NewsletterBox";
import { ArrowLeft } from "lucide-react";
import { publishedArticles } from "../data/journal";
import { formatJournalDate } from "./journal.index";

export const Route = createFileRoute("/journal/$slug")({
  loader: ({ params }) => {
    const article = publishedArticles.find((entry) => entry.slug === params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.article.title} — Sufi Atlas Journal` },
          { name: "description", content: loaderData.article.dek },
          { property: "og:title", content: loaderData.article.title },
          { property: "og:type", content: "article" },
        ]
      : [],
  }),
  component: JournalArticlePage,
});

function JournalArticlePage() {
  const { article } = Route.useLoaderData();
  return (
    <article>
      <header className="border-b border-gold/30">
        <div className="mx-auto max-w-3xl px-5 py-16 lg:px-8 md:py-20">
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-stone hover:text-lapis-deep"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Journal
          </Link>
          <div className="mt-6 text-[11px] uppercase tracking-[0.28em] text-gold">
            {article.category} · {formatJournalDate(article.date)} · {article.readingMinutes} min
          </div>
          <h1 className="mt-4 font-serif text-5xl leading-[1.05] text-lapis-deep text-balance">
            {article.title}
          </h1>
          <p className="mt-5 text-xl leading-relaxed text-stone">{article.dek}</p>
          <p className="mt-6 text-xs text-stone/80">
            Sufi Atlas editors · AI-assisted research article, checked against the sources listed below
          </p>
        </div>
      </header>
      <div className="mx-auto max-w-3xl px-5 py-14 lg:px-8">
        {article.body.map((block, index) => (
          <section key={block.heading ?? index} className="mb-10">
            {block.heading && (
              <h2 className="mb-4 font-serif text-3xl text-lapis-deep">{block.heading}</h2>
            )}
            {block.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="mt-4 text-lg leading-relaxed text-stone">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
        <div className="grid gap-8 border-t border-gold/30 pt-8 md:grid-cols-2">
          <div>
            <div className="text-[10px] uppercase tracking-[0.26em] text-gold">Continue</div>
            <ul className="mt-3 space-y-2">
              {article.related.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-lapis-deep underline decoration-gold/50 hover:text-ruby">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.26em] text-gold">Sources</div>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-stone">
              {article.sources.map((source) => (
                <li key={source}>{source}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10">
          <NewsletterBox locale="en" />
        </div>
        <p className="mt-10 text-sm text-stone">
          Found an error? <a href="/about#corrections" className="underline decoration-gold/50">Send a correction</a>.
        </p>
      </div>
    </article>
  );
}
