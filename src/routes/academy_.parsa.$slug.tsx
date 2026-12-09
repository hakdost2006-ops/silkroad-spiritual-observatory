import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { FieldLabel, PageHeader } from "../components/ui-primitives";
import { LessonCheck } from "../components/LessonCheck";
import { LessonMarkdown } from "../components/LessonMarkdown";
import { parsaLessons } from "../data/parsa-lessons";
import { courseOne } from "../data/turaniya";

export const Route = createFileRoute("/academy_/parsa/$slug")({
  loader: ({ params }) => {
    const lesson = parsaLessons.find((entry) => entry.slug === params.slug);
    if (!lesson) throw notFound();
    return { lesson };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.lesson.title} — The Decisive Discourse — Turaniya` },
          {
            name: "description",
            content: `Module ${loaderData.lesson.module}, lesson ${loaderData.lesson.number}: Muhammad Parsa's Faṣl al-khiṭāb, printed pages ${loaderData.lesson.pages}.`,
          },
        ]
      : [],
  }),
  component: ParsaLessonPage,
});

function ParsaLessonPage() {
  const { lesson } = Route.useLoaderData();
  const moduleLessons = parsaLessons.filter((entry) => entry.module === lesson.module);
  const index = moduleLessons.findIndex((entry) => entry.slug === lesson.slug);
  const previous =
    moduleLessons[index - 1] ??
    parsaLessons.filter((entry) => entry.module === lesson.module - 1).at(-1);
  const next =
    moduleLessons[index + 1] ?? parsaLessons.find((entry) => entry.module === lesson.module + 1);
  const module = courseOne.modules.find((entry) => entry.number === lesson.module);

  return (
    <div>
      <PageHeader
        eyebrow={`Turaniya · The Decisive Discourse · Module ${lesson.module} · Lesson ${lesson.number} of ${moduleLessons.length}`}
        title={lesson.title}
        intro={module ? `${module.title}. Printed pages ${lesson.pages}.` : `Printed pages ${lesson.pages}.`}
      />
      <article className="mx-auto max-w-3xl px-5 py-12 lg:px-8">
        <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.18em] text-stone">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" /> About {lesson.minutes} minutes
          </span>
          <span className="border border-gold/40 px-2.5 py-1">
            {lesson.status === "editor-reviewed" ? "Editor reviewed" : "Draft for editor review"}
          </span>
        </div>
        <p className="mt-6 border-l-2 border-gold/50 pl-4 text-sm leading-relaxed text-stone">
          Quotations are from the Sufi Atlas AI-assisted research translation of the Bukhara
          lithograph. References in square brackets give the printed page and the unit number, so
          every passage can be checked against the source.
        </p>

        <LessonMarkdown source={lesson.body} />

        <section className="mt-14">
          <h2 className="font-serif text-3xl text-lapis-deep">Check your reading</h2>
          <div className="mt-6">
            <LessonCheck id={`parsa/${lesson.slug}`} questions={lesson.checks} />
          </div>
        </section>

        <section className="mt-12 border-t border-gold/30 pt-8">
          <FieldLabel>Go further</FieldLabel>
          <ul className="mt-2 space-y-2">
            <li>
              <a href="/journal/parsa-decisive-discourse" className="text-lapis-deep underline decoration-gold/50 hover:text-ruby">
                Journal: Muhammad Parsa and The Decisive Discourse
              </a>
            </li>
            <li>
              <a href="/academy#course-one" className="text-lapis-deep underline decoration-gold/50 hover:text-ruby">
                All modules of the course
              </a>
            </li>
          </ul>
        </section>

        <nav className="mt-12 flex flex-wrap justify-between gap-4 border-t border-gold/30 pt-8 text-sm">
          {previous ? (
            <Link
              to="/academy/parsa/$slug"
              params={{ slug: previous.slug }}
              className="inline-flex items-center gap-2 text-lapis-deep hover:text-ruby"
            >
              <ArrowLeft className="h-4 w-4" /> {previous.title}
            </Link>
          ) : (
            <a href="/academy#course-one" className="inline-flex items-center gap-2 text-lapis-deep hover:text-ruby">
              <ArrowLeft className="h-4 w-4" /> The course
            </a>
          )}
          {next ? (
            <Link
              to="/academy/parsa/$slug"
              params={{ slug: next.slug }}
              className="inline-flex items-center gap-2 text-lapis-deep hover:text-ruby"
            >
              {next.title} <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <a href="/academy#course-one" className="inline-flex items-center gap-2 text-lapis-deep hover:text-ruby">
              Back to the course <ArrowRight className="h-4 w-4" />
            </a>
          )}
        </nav>
      </article>
    </div>
  );
}
