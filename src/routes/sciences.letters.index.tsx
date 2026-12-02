import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Lock } from "lucide-react";
import { PageHeader, Ornament, SectionHeader } from "../components/ui-primitives";
import { AbjadCalculator, AbjadTable } from "../components/AbjadCalculator";
import { heldBack, letterLessons, lettersOverview } from "../data/letters";

export const Route = createFileRoute("/sciences/letters/")({
  head: () => ({
    meta: [
      { title: "The Science of Letters (ʿIlm al-Ḥurūf) — Sufi Atlas" },
      {
        name: "description",
        content:
          "Foundations of the science of letters: the Arabic alphabet, abjad numbers, the history from al-Būnī to Timurid Herat, and an abjad calculator.",
      },
      { property: "og:title", content: "The Science of Letters — Sufi Atlas" },
    ],
  }),
  component: LettersIndex,
});

function LettersIndex() {
  return (
    <div>
      <PageHeader eyebrow="Sciences" title={lettersOverview.title} intro={lettersOverview.intro} />
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <SectionHeader eyebrow="Foundations" title="Five pages to begin" />
        <ol className="mt-10 grid gap-4 md:grid-cols-2">
          {letterLessons.map((lesson) => (
            <li key={lesson.slug}>
              <Link
                to="/sciences/letters/$slug"
                params={{ slug: lesson.slug }}
                className="group flex h-full gap-5 border border-gold/25 bg-card p-6 transition-colors hover:border-gold"
              >
                <span className="font-serif text-4xl text-gold">
                  {String(lesson.number).padStart(2, "0")}
                </span>
                <span>
                  <span className="block font-serif text-2xl leading-tight text-lapis-deep">
                    {lesson.title}
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-stone">
                    {lesson.summary}
                  </span>
                  <span className="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-stone">
                    {lesson.minutes} min read
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-stone/80">
          {lettersOverview.editionNote}
        </p>
      </section>

      <section className="bg-parchment py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <SectionHeader eyebrow="Reference" title="The abjad table" />
            <div className="mt-8">
              <AbjadTable />
            </div>
          </div>
          <div className="lg:pt-24">
            <AbjadCalculator />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-16 lg:px-8">
        <div className="flex items-center gap-3 text-gold">
          <Lock className="h-5 w-5" />
          <span className="text-[11px] uppercase tracking-[0.28em]">Boundary</span>
        </div>
        <h2 className="mt-3 font-serif text-4xl text-lapis-deep">{heldBack.title}</h2>
        {heldBack.body.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="mt-4 leading-relaxed text-stone">
            {paragraph}
          </p>
        ))}
        <Ornament className="my-10" />
        <Link
          to="/academy"
          className="inline-flex items-center gap-2 bg-lapis-deep px-5 py-3 text-ivory transition-colors hover:bg-lapis"
        >
          Study further in Turaniya <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
