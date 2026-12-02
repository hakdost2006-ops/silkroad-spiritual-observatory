import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageHeader } from "../components/ui-primitives";
import { AbjadCalculator, AbjadTable } from "../components/AbjadCalculator";
import { letterLessons } from "../data/letters";

export const Route = createFileRoute("/sciences/letters/$slug")({
  loader: ({ params }) => {
    const lesson = letterLessons.find((entry) => entry.slug === params.slug);
    if (!lesson) throw notFound();
    return { lesson };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.lesson.title} — The Science of Letters — Sufi Atlas` },
          { name: "description", content: loaderData.lesson.summary },
          { property: "og:title", content: loaderData.lesson.title },
        ]
      : [],
  }),
  component: LetterLessonPage,
});

function LetterLessonPage() {
  const { lesson } = Route.useLoaderData();
  const index = letterLessons.findIndex((entry) => entry.slug === lesson.slug);
  const previous = letterLessons[index - 1];
  const next = letterLessons[index + 1];

  return (
    <div>
      <PageHeader
        eyebrow={`The Science of Letters · ${String(lesson.number).padStart(2, "0")}`}
        title={lesson.title}
        intro={lesson.summary}
      />
      <article className="mx-auto max-w-3xl px-5 py-16 lg:px-8">
        {lesson.sections.map((section) => (
          <section key={section.heading} className="mb-12">
            <h2 className="font-serif text-3xl text-lapis-deep">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="mt-4 text-lg leading-relaxed text-stone">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
        {lesson.slug === "abjad-numbers" && (
          <div className="mb-12 space-y-8">
            <AbjadTable />
            <AbjadCalculator />
          </div>
        )}
        <section className="border-t border-gold/30 pt-8">
          <div className="text-[10px] uppercase tracking-[0.26em] text-gold">Sources</div>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-stone">
            {lesson.sources.map((source) => (
              <li key={source.label}>
                {source.href ? (
                  <a href={source.href} className="underline decoration-gold/50 hover:text-lapis-deep">
                    {source.label}
                  </a>
                ) : (
                  source.label
                )}
              </li>
            ))}
          </ul>
        </section>
        <nav className="mt-12 flex flex-wrap justify-between gap-4 border-t border-gold/30 pt-8 text-sm">
          {previous ? (
            <Link
              to="/sciences/letters/$slug"
              params={{ slug: previous.slug }}
              className="inline-flex items-center gap-2 text-lapis-deep hover:text-ruby"
            >
              <ArrowLeft className="h-4 w-4" /> {previous.title}
            </Link>
          ) : (
            <Link to="/sciences/letters" className="inline-flex items-center gap-2 text-lapis-deep hover:text-ruby">
              <ArrowLeft className="h-4 w-4" /> All foundation pages
            </Link>
          )}
          {next ? (
            <Link
              to="/sciences/letters/$slug"
              params={{ slug: next.slug }}
              className="inline-flex items-center gap-2 text-lapis-deep hover:text-ruby"
            >
              {next.title} <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <Link to="/academy" className="inline-flex items-center gap-2 text-lapis-deep hover:text-ruby">
              Continue in Turaniya <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </nav>
      </article>
    </div>
  );
}
