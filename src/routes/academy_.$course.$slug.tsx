import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { FieldLabel, PageHeader } from "../components/ui-primitives";
import { LessonCheck } from "../components/LessonCheck";
import { courses, lessons as orientationAll, type Lesson } from "../data/turaniya-lessons";
import { lettersLessons } from "../data/letters-course";
import { hojaLessons } from "../data/hoja-course";

const allLessons: Lesson[] = [...orientationAll, ...lettersLessons, ...hojaLessons];
const lessonsOf = (course: string) =>
  allLessons.filter((entry) => entry.course === course).sort((a, b) => a.number - b.number);

export const Route = createFileRoute("/academy_/$course/$slug")({
  loader: ({ params }) => {
    const lesson = lessonsOf(params.course).find((entry) => entry.slug === params.slug);
    if (!lesson) throw notFound();
    return { lesson };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.lesson.title} — Turaniya — Sufi Atlas` },
          { name: "description", content: loaderData.lesson.question },
          { property: "og:title", content: loaderData.lesson.title },
        ]
      : [],
  }),
  component: LessonPage,
});

const statusText = {
  "editor-review": "Draft for editor review",
  "editor-reviewed": "Editor reviewed",
} as const;

function LessonPage() {
  const { lesson } = Route.useLoaderData();
  const course = courses[lesson.course];
  const courseLessons = lessonsOf(lesson.course);
  const index = courseLessons.findIndex((entry) => entry.slug === lesson.slug);
  const previous = courseLessons[index - 1];
  const next = courseLessons[index + 1];

  return (
    <div>
      <PageHeader
        eyebrow={`Turaniya · ${course.short} · Lesson ${lesson.number}${lesson.course === "letters" ? " of 8" : ` of ${courseLessons.length}`}`}
        title={lesson.title}
        intro={lesson.question}
      />
      <article className="mx-auto max-w-3xl px-5 py-12 lg:px-8">
        <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.18em] text-stone">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" /> About {lesson.minutes} minutes
          </span>
          <span className="border border-gold/40 px-2.5 py-1">{statusText[lesson.status]}</span>
        </div>

        <section className="mt-10 border-l-2 border-gold bg-parchment p-6">
          <FieldLabel>The passage</FieldLabel>
          {lesson.passage.text.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="mt-3 font-serif text-xl leading-relaxed text-lapis-deep">
              {paragraph}
            </p>
          ))}
          <p className="mt-4 text-sm text-stone">{lesson.passage.source}</p>
          {lesson.passage.note && (
            <p className="mt-3 text-sm italic leading-relaxed text-stone">{lesson.passage.note}</p>
          )}
        </section>

        {lesson.reading.map((section) => (
          <section key={section.heading} className="mt-12">
            <h2 className="font-serif text-3xl text-lapis-deep">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="mt-4 text-lg leading-relaxed text-stone">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        {lesson.terms && (
          <section className="mt-12">
            <h2 className="font-serif text-3xl text-lapis-deep">Key terms</h2>
            <dl className="mt-4 divide-y divide-gold/20 border-y border-gold/20">
              {lesson.terms.map((term) => (
                <div key={term.term} className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr]">
                  <dt className="font-serif text-lg text-lapis-deep">
                    {term.term}
                    {term.arabic && (
                      <span className="ml-2 font-normal text-gold" lang="ar" dir="rtl">
                        {term.arabic}
                      </span>
                    )}
                  </dt>
                  <dd className="text-stone">{term.meaning}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section className="mt-12 border border-gold/30 p-5">
          <FieldLabel>Evidence · {lesson.evidence.kind}</FieldLabel>
          <p className="text-sm leading-relaxed text-stone">{lesson.evidence.text}</p>
        </section>

        <section className="mt-12">
          <h2 className="font-serif text-3xl text-lapis-deep">Today</h2>
          <p className="mt-4 text-lg leading-relaxed text-stone">{lesson.today}</p>
        </section>

        <section className="mt-12">
          <h2 className="font-serif text-3xl text-lapis-deep">Check your reading</h2>
          <div className="mt-6">
            <LessonCheck id={`${lesson.course}/${lesson.slug}`} questions={lesson.checks} />
          </div>
        </section>

        <section className="mt-12 border-t border-gold/30 pt-8">
          <FieldLabel>Go further</FieldLabel>
          <ul className="mt-2 space-y-2">
            {lesson.further.map((link) => (
              <li key={link.to}>
                <a href={link.to} className="text-lapis-deep underline decoration-gold/50 hover:text-ruby">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <nav className="mt-12 flex flex-wrap justify-between gap-4 border-t border-gold/30 pt-8 text-sm">
          {previous ? (
            <Link
              to="/academy/$course/$slug"
              params={{ course: lesson.course, slug: previous.slug }}
              className="inline-flex items-center gap-2 text-lapis-deep hover:text-ruby"
            >
              <ArrowLeft className="h-4 w-4" /> {previous.title}
            </Link>
          ) : (
            <a href={lesson.course === "orientation" ? "/academy#begin" : "/academy#doors"} className="inline-flex items-center gap-2 text-lapis-deep hover:text-ruby">
              <ArrowLeft className="h-4 w-4" /> Turaniya
            </a>
          )}
          {next ? (
            <Link
              to="/academy/$course/$slug"
              params={{ course: lesson.course, slug: next.slug }}
              className="inline-flex items-center gap-2 text-lapis-deep hover:text-ruby"
            >
              {next.title} <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <a href="/academy#doors" className="inline-flex items-center gap-2 text-lapis-deep hover:text-ruby">
              {lesson.course === "orientation" ? "Choose your door" : "Back to Turaniya"} <ArrowRight className="h-4 w-4" />
            </a>
          )}
        </nav>
      </article>
    </div>
  );
}
