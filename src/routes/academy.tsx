import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpenText, Lock, ShieldCheck } from "lucide-react";
import silkRoadMap from "../assets/silk-road-map.jpg";
import { Ornament, Panel, SectionHeader, FieldLabel } from "../components/ui-primitives";
import { courseOne, modernThemes, tiers, upcomingCourses } from "../data/turaniya";

export const Route = createFileRoute("/academy")({
  head: () => ({
    meta: [
      { title: "Turaniya — the Sufi Atlas Academy" },
      {
        name: "description",
        content:
          "Self-paced courses on the masters and schools of Central Asian Sufism, built on their own texts. Begin with Muhammad Parsa's Decisive Discourse.",
      },
      { property: "og:title", content: "Turaniya — the Sufi Atlas Academy" },
      {
        property: "og:description",
        content:
          "Learn the masters and schools of Central Asian Sufism from their own texts, at your own pace.",
      },
    ],
  }),
  component: TuraniyaPage,
});

const statusLabel = {
  "editor-reviewed": "Open",
  "in-review": "In editorial review",
  planned: "In preparation",
} as const;

function TuraniyaPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-gold/30 bg-lapis-deep text-ivory">
        <img
          src={silkRoadMap}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-star-tile opacity-[0.08]" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 py-20 lg:px-8 md:py-28">
          <div className="text-[11px] uppercase tracking-[0.3em] text-gold">
            The Sufi Atlas Academy
          </div>
          <h1 className="mt-4 font-serif text-6xl leading-none md:text-7xl">Turaniya</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ivory/80">
            Learn the masters and schools of Central Asian Sufism from their own texts, at your own
            pace. Turaniya takes its name from Turan, the old name for the lands beyond the Oxus
            where these masters lived and taught.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#course-one"
              className="inline-flex items-center gap-2 bg-gold px-5 py-3 text-lapis-deep transition-colors hover:bg-gold-soft"
            >
              Begin with Course 1 <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#tiers"
              className="inline-flex items-center gap-2 border border-gold/50 px-5 py-3 text-ivory transition-colors hover:border-gold"
            >
              How the school works
            </a>
          </div>
        </div>
      </section>

      <section id="tiers" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-20 lg:px-8">
        <SectionHeader
          eyebrow="Three tiers"
          title="Foundations first, then the deeper sciences"
          intro="Everyone begins with the primary texts. Each tier opens after the one before it, so that advanced study rests on a real grounding in the masters' own words."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {tiers.map((tier) => (
            <Panel key={tier.id} className="flex flex-col">
              <div className="flex items-baseline justify-between">
                <span className="font-serif text-5xl text-gold">{tier.numeral}</span>
                {tier.id === "advanced" ? (
                  <Lock className="h-5 w-5 text-stone" />
                ) : (
                  <BookOpenText className="h-5 w-5 text-gold" />
                )}
              </div>
              <h3 className="mt-3 font-serif text-3xl text-lapis-deep">{tier.name}</h3>
              <div className="mt-1 text-xs uppercase tracking-[0.2em] text-stone">
                {tier.access}
              </div>
              <p className="mt-4 flex-1 leading-relaxed text-stone">{tier.description}</p>
              {tier.gate && (
                <div className="mt-5 border-t border-gold/25 pt-4">
                  <FieldLabel>Gate to the next tier</FieldLabel>
                  <p className="text-sm leading-relaxed text-stone">{tier.gate}</p>
                </div>
              )}
            </Panel>
          ))}
        </div>
      </section>

      <section id="course-one" className="scroll-mt-28 bg-parchment py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <div className="text-[11px] uppercase tracking-[0.28em] text-gold">
                Foundations · Course 1
              </div>
              <h2 className="mt-3 font-serif text-5xl leading-tight text-lapis-deep">
                {courseOne.title}
              </h2>
              <p className="mt-2 font-serif text-xl text-stone">{courseOne.subtitle}</p>
              <p className="mt-6 leading-relaxed text-stone">{courseOne.description}</p>
              <p className="mt-4 text-sm text-stone">{courseOne.author}</p>
              <p className="mt-6 border-l-2 border-gold pl-4 text-sm leading-relaxed text-stone">
                {courseOne.translationNote}
              </p>
              <Link
                to="/journal/$slug"
                params={{ slug: "parsa-decisive-discourse" }}
                className="mt-6 inline-flex items-center gap-2 text-lapis-deep hover:text-ruby"
              >
                Read: Muhammad Parsa and The Decisive Discourse <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <ol className="space-y-3">
              {courseOne.modules.map((module) => (
                <li
                  key={module.number}
                  className="grid gap-4 border border-gold/25 bg-card p-5 sm:grid-cols-[auto_1fr_auto] sm:items-start"
                >
                  <span className="font-serif text-3xl text-gold">
                    {String(module.number).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl leading-tight text-lapis-deep">
                      {module.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-stone">{module.question}</p>
                    <p className="mt-2 text-xs text-stone/70">Printed pages {module.pages}</p>
                  </div>
                  <span
                    className={`justify-self-start whitespace-nowrap border px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] ${module.status === "editor-reviewed" ? "border-lapis-deep bg-lapis-deep text-ivory" : "border-gold/40 text-stone"}`}
                  >
                    {statusLabel[module.status]}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader eyebrow="Coming to Foundations" title="The next courses" />
            <ul className="mt-8 space-y-4">
              {upcomingCourses.map((course) => (
                <li key={course.title} className="border-l-2 border-gold/50 pl-4">
                  <h3 className="font-serif text-2xl text-lapis-deep">{course.title}</h3>
                  <p className="mt-1 leading-relaxed text-stone">{course.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeader eyebrow="Also open now" title="The Science of Letters" />
            <p className="mt-6 leading-relaxed text-stone">
              Five free foundation pages introduce the Arabic alphabet, abjad numbers and the history
              of the science of letters from al-Būnī to Timurid Herat. Close reading of Ibn Turka
              belongs to Studies; the full corpus to the Advanced School.
            </p>
            <Link
              to="/sciences/letters"
              className="mt-6 inline-flex items-center gap-2 bg-lapis-deep px-5 py-3 text-ivory transition-colors hover:bg-lapis"
            >
              Open the foundation pages <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-lapis-deep py-20 text-ivory">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-[11px] uppercase tracking-[0.28em] text-gold">Why this matters now</div>
          <h2 className="mt-3 max-w-3xl font-serif text-5xl leading-tight">
            Old masters, present questions
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {modernThemes.map((theme) => (
              <div key={theme.title} className="border border-gold/25 bg-ivory/[0.04] p-6">
                <h3 className="font-serif text-2xl text-gold-soft">{theme.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/75">{theme.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20 lg:px-8">
        <div className="flex items-center gap-3 text-gold">
          <ShieldCheck className="h-5 w-5" />
          <span className="text-[11px] uppercase tracking-[0.28em]">What Turaniya is not</span>
        </div>
        <ul className="mt-6 space-y-3 leading-relaxed text-stone">
          <li>It is a school of history and texts. It is not a tariqa, and it gives no initiation, spiritual authorization or personal guidance.</li>
          <li>It describes practices as the sources describe them. It does not teach dhikr, breathwork, retreat or healing as exercises.</li>
          <li>It gives no medical, psychological or religious rulings.</li>
          <li>Course materials are AI-assisted and reviewed by the editors before they open. Each lesson shows its review status and the pages it draws on.</li>
        </ul>
        <Ornament className="my-12" />
        <p className="text-sm leading-relaxed text-stone">
          Learner accounts, progress tracking and Advanced School enrolment are in development. This
          page collects no personal or payment information.
        </p>
      </section>
    </div>
  );
}
