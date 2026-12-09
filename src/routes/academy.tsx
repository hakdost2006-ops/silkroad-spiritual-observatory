import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpenText, CheckCircle2, Lock, ShieldCheck } from "lucide-react";
import { useProgress } from "../components/LessonCheck";
import { lessonsFor } from "../data/turaniya-lessons";
import { parsaLessons } from "../data/parsa-lessons";
import { lettersCourse } from "../data/letters-course";
import { hojaLessons } from "../data/hoja-course";
import turaniyaHeader from "../assets/turaniya-academy-header.webp";
import { Ornament, Panel, SectionHeader, FieldLabel } from "../components/ui-primitives";
import {
  courseOne,
  doors,
  modernThemes,
  nameLessonParts,
  tiers,
} from "../data/turaniya";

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
  "in-review": "Open as draft",
  planned: "In preparation",
} as const;

function OrientationList() {
  const progress = useProgress();
  const lessons = lessonsFor("orientation");
  const completed = lessons.filter((lesson) => progress[`orientation/${lesson.slug}`]).length;
  return (
    <>
      <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {lessons.map((lesson) => {
          const done = progress[`orientation/${lesson.slug}`];
          return (
            <li key={lesson.slug}>
              <Link
                to="/academy/$course/$slug"
                params={{ course: "orientation", slug: lesson.slug }}
                className="group flex h-full flex-col border border-gold/25 bg-card p-5 transition-colors hover:border-gold"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl text-gold">
                    {String(lesson.number).padStart(2, "0")}
                  </span>
                  {done && <CheckCircle2 className="h-5 w-5 text-lapis-deep" aria-label="Completed" />}
                </div>
                <h3 className="mt-2 font-serif text-2xl leading-tight text-lapis-deep group-hover:text-ruby">
                  {lesson.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-stone">{lesson.question}</p>
                <span className="mt-4 text-xs uppercase tracking-[0.18em] text-stone">
                  {lesson.minutes} min · Begin
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
      <p className="mt-6 text-sm text-stone">
        {completed > 0
          ? `${completed} of ${lessons.length} lessons complete in this browser.`
          : "Drafts for editor review. Progress is saved in your browser; no account is needed."}
      </p>
    </>
  );
}

function ModuleLessons({ module }: { module: number }) {
  const progress = useProgress();
  const lessons = parsaLessons.filter((lesson) => lesson.module === module);
  if (!lessons.length) return null;
  return (
    <ol className="mt-4 space-y-1.5 border-t border-gold/20 pt-3 text-sm">
      {lessons.map((lesson) => (
        <li key={lesson.slug} className="flex items-center gap-2">
          <span className="w-5 text-gold">{lesson.number}.</span>
          <Link
            to="/academy/parsa/$slug"
            params={{ slug: lesson.slug }}
            className="text-lapis-deep underline decoration-gold/40 hover:text-ruby"
          >
            {lesson.title}
          </Link>
          {progress[`parsa/${lesson.slug}`] && (
            <CheckCircle2 className="h-4 w-4 text-lapis-deep" aria-label="Completed" />
          )}
        </li>
      ))}
    </ol>
  );
}

function HojaCourse() {
  const progress = useProgress();
  return (
    <div className="mt-10 border border-gold/40 bg-card p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <FieldLabel>Free companion course · all doors</FieldLabel>
          <h3 className="font-serif text-3xl text-lapis-deep">The Hoja's Mirror</h3>
        </div>
        <p className="text-sm text-stone">Six lessons · about 75 minutes</p>
      </div>
      <p className="mt-3 max-w-3xl text-stone">
        The true masters always had a sense of humour. Six tales of Nasreddin Hoja and the Uzbek
        Afandi, from the oldest English translation, read beside the teachings of Parsa, Hamadani
        and al-Hujwiri.
      </p>
      <ol className="mt-5 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
        {hojaLessons.map((lesson) => (
          <li key={lesson.slug} className="flex items-center gap-2">
            <span className="w-5 text-gold">{lesson.number}.</span>
            <Link
              to="/academy/$course/$slug"
              params={{ course: "hoja", slug: lesson.slug }}
              className="text-lapis-deep underline decoration-gold/40 hover:text-ruby"
            >
              {lesson.title}
            </Link>
            {progress[`hoja/${lesson.slug}`] && (
              <CheckCircle2 className="h-4 w-4 text-lapis-deep" aria-label="Completed" />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

function TuraniyaPage() {
  return (
    <div>
      <section aria-label="Turaniya Academy" className="border-b border-gold/35 bg-[#123430] text-ivory">
        <h1 className="sr-only">Turaniya Academy</h1>
        <img
          src={turaniyaHeader}
          alt="Turaniya Academy header plate: a ribbed Timurid dome above the Names al-Jāmiʿ and an-Nūr; the Khwājagān, Kubrawiyya, Naqshbandiyya and Yasaviyya with their regions around a 4×4 abjad square with the constant 3,323; the Names al-Qayyūm and al-Ḥakīm; and the Qurʾānic opening letters"
          className="mx-auto block h-auto w-full max-w-[1600px]"
          loading="eager"
          fetchPriority="high"
        />
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p className="max-w-2xl text-lg leading-relaxed text-ivory/80">
            Learn the masters and schools of Central Asian Sufism from their own texts, at your own
            pace. Turaniya takes its name from Turan, the old name for the lands beyond the Oxus
            where these masters lived and taught.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#begin"
              className="inline-flex items-center gap-2 bg-gold px-5 py-3 text-lapis-deep transition-colors hover:bg-gold-soft"
            >
              Where to begin <ArrowRight className="h-4 w-4" />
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

      <section id="begin" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-20 lg:px-8">
        <SectionHeader
          eyebrow="Where to begin"
          title="Orientation: The Way In"
          intro="Four short free lessons, about fifteen minutes each, open the school. They need no account. At the end you choose one of four doors, and you may open more than one."
        />
        <OrientationList />
      </section>

      <section id="doors" className="scroll-mt-28 border-y border-gold/25 bg-parchment py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeader
            eyebrow="Four doors"
            title="Masters, Names, Letters and Healing"
            intro="Each door has a free foundation course, deeper study with a learner account, and an Advanced School. You can be advanced in one door and a beginner in another."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {doors.map((door) => (
              <Panel key={door.id} className="flex flex-col">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-5xl text-gold">{door.letter}</span>
                  <h3 className="font-serif text-3xl leading-tight text-lapis-deep">{door.name}</h3>
                </div>
                <p className="mt-3 text-sm text-stone">For readers who want {door.suits}.</p>
                <div className="mt-6">
                  <FieldLabel>I · Foundation course</FieldLabel>
                  <p className="font-serif text-xl text-lapis-deep">{door.foundation.title}</p>
                  {door.id === "letters" ? (
                    <ol className="mt-2 space-y-1 text-sm">
                      {lettersCourse.map((unit) => (
                        <li key={unit.href}>
                          <span className="text-gold">{unit.number}.</span>{" "}
                          <a href={unit.href} className="text-lapis-deep underline decoration-gold/40 hover:text-ruby">
                            {unit.title}
                          </a>
                        </li>
                      ))}
                    </ol>
                  ) : door.id === "masters" ? (
                    <ol className="mt-2 space-y-1 text-sm text-stone">
                      {door.foundation.units.map((unit, i) => (
                        <li key={unit}>
                          <span className="text-gold">{i + 1}.</span>{" "}
                          {i < 2 ? (
                            <Link
                              to="/academy/parsa/$slug"
                              params={{ slug: i === 0 ? "who-is-speaking" : "nothing-inward-against-the-law" }}
                              className="text-lapis-deep underline decoration-gold/40 hover:text-ruby"
                            >
                              {unit}
                            </Link>
                          ) : (
                            unit
                          )}
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <ol className="mt-2 space-y-1 text-sm text-stone">
                      {door.foundation.units.map((unit, i) => (
                        <li key={unit}>
                          <span className="text-gold">{i + 1}.</span> {unit}
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
                <div className="mt-6 border-t border-gold/25 pt-4">
                  <FieldLabel>II · Studies</FieldLabel>
                  <ul className="space-y-1 text-sm text-stone">
                    {door.studies.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex-1 border-t border-gold/25 pt-4">
                  <FieldLabel>III · Advanced School</FieldLabel>
                  <p className="text-sm text-stone">{door.advanced}</p>
                </div>
                {door.id === "masters" && (
                  <a href="#course-one" className="mt-6 inline-flex items-center gap-2 text-lapis-deep hover:text-ruby">
                    See the Parsa course <ArrowRight className="h-4 w-4" />
                  </a>
                )}
                {door.id === "letters" && (
                  <Link to="/sciences/letters" className="mt-6 inline-flex items-center gap-2 text-lapis-deep hover:text-ruby">
                    Open the letter pages already live <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
                {door.id === "healing" && (
                  <p className="mt-6 text-xs leading-relaxed text-stone">
                    Taught as history of medicine. No lesson gives diagnosis, dosage or treatment
                    advice.
                  </p>
                )}
                {door.id === "names" && (
                  <a
                    href="https://abodeofasma.com"
                    className="mt-6 inline-flex items-center gap-2 text-lapis-deep hover:text-ruby"
                  >
                    Hear and reflect on each Name at Abode of Asma <ArrowRight className="h-4 w-4" />
                  </a>
                )}
                {door.id === "names" && (
                  <div className="mt-6 text-sm text-stone">
                    <FieldLabel>Every Name lesson</FieldLabel>
                    <ol className="list-decimal space-y-0.5 pl-5">
                      {nameLessonParts.map((part) => (
                        <li key={part}>{part}</li>
                      ))}
                    </ol>
                  </div>
                )}
              </Panel>
            ))}
          </div>
          <HojaCourse />
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-stone">
            The twelve Paths of the Names are an editorial arrangement of the familiar list of
            ninety-nine, not a claim that the Names were revealed in groups. Each Name lesson gives a
            Qurʾanic verse or prophetic supplication for recitation, with its source; later devotional
            and lettrist practice is described as history, never prescribed.
          </p>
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

      <section id="course-one" className="scroll-mt-28 py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <div className="text-[11px] uppercase tracking-[0.28em] text-gold">
                Door A · Foundation course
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
                    <ModuleLessons module={module.number} />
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
          <span className="text-[11px] uppercase tracking-[0.28em]">What Turaniya is, and is not</span>
        </div>
        <ul className="mt-6 space-y-3 leading-relaxed text-stone">
          <li>Turaniya is a school of texts. It is not a tariqa, and its courses give no initiation or spiritual authorization.</li>
          <li>Behind the school is a living practice, not only an archive. Students who complete the Studies level may ask to continue in personal study with the editor, who was formed in the Naqshbandi and Yasawi traditions of Central Asia. This is offered privately, at the teacher's discretion, and is not a pledge to any order.</li>
          <li>In the courses, apart from Qurʾanic verses and prophetic supplications offered for recitation with their sources, practices are described as the sources describe them. Order-specific dhikr, breathwork, retreat and healing are not taught as online exercises; they belong to study with a teacher.</li>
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
