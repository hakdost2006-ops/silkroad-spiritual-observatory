import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { FieldLabel, PageHeader } from "../ui-primitives";
import { LessonCheck } from "../LessonCheck";
import { LessonMarkdown } from "../LessonMarkdown";
import { AcademyLink } from "./TuraniyaPage";
import type { Lesson } from "../../data/turaniya-lessons";
import type { ReadingLesson } from "../../data/parsa-lessons";
import { parsaLessons } from "../../data/parsa-lessons";
import { academyUi } from "../../i18n/academy-ui";
import { turaniyaContent } from "../../i18n/turaniya-content";
import {
  courseNames,
  englishLessonsOf,
  localizeLesson,
  localizeParsa,
  parsaCourseName,
} from "../../i18n/academy-lessons";
import { chrome, localeHref, type Locale } from "../../i18n/locale";

function TranslationNote({ locale, translated }: { locale: Locale; translated: boolean }) {
  if (locale === "en") return null;
  return (
    <p className="mt-6 border-l-2 border-gold/50 pl-4 text-xs leading-relaxed text-stone">
      {translated ? chrome[locale].notice : academyUi[locale].englishOnly}
    </p>
  );
}

export function LessonView({ english, locale }: { english: Lesson; locale: Locale }) {
  const ui = academyUi[locale];
  const { lesson, translated } = localizeLesson(english, locale);
  const course = courseNames[locale][lesson.course];
  const courseLessons = englishLessonsOf(lesson.course);
  const index = courseLessons.findIndex((entry) => entry.slug === lesson.slug);
  const previous = courseLessons[index - 1] && localizeLesson(courseLessons[index - 1], locale).lesson;
  const next = courseLessons[index + 1] && localizeLesson(courseLessons[index + 1], locale).lesson;
  const home = localeHref("/academy", locale);
  const total = lesson.course === "letters" ? 8 : courseLessons.length;

  return (
    <div>
      <PageHeader
        eyebrow={`${ui.brand} · ${course.short} · ${ui.lessonOf(lesson.number, total)}`}
        title={lesson.title}
        intro={lesson.question}
      />
      <article className="mx-auto max-w-3xl px-5 py-12 lg:px-8">
        <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.18em] text-stone">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" /> {ui.aboutMinutes(lesson.minutes)}
          </span>
          <span className="border border-gold/40 px-2.5 py-1">{ui.status[lesson.status]}</span>
        </div>
        <TranslationNote locale={locale} translated={translated} />

        <section className="mt-10 border-l-2 border-gold bg-parchment p-6">
          <FieldLabel>{ui.thePassage}</FieldLabel>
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
            <h2 className="font-serif text-3xl text-lapis-deep">{ui.keyTerms}</h2>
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
          <FieldLabel>
            {ui.evidence} · {lesson.evidence.kind}
          </FieldLabel>
          <p className="text-sm leading-relaxed text-stone">{lesson.evidence.text}</p>
        </section>

        <section className="mt-12">
          <h2 className="font-serif text-3xl text-lapis-deep">{ui.today}</h2>
          <p className="mt-4 text-lg leading-relaxed text-stone">{lesson.today}</p>
        </section>

        <section className="mt-12">
          <h2 className="font-serif text-3xl text-lapis-deep">{ui.checkReading}</h2>
          <div className="mt-6">
            <LessonCheck id={`${lesson.course}/${lesson.slug}`} questions={lesson.checks} locale={locale} />
          </div>
        </section>

        <section className="mt-12 border-t border-gold/30 pt-8">
          <FieldLabel>{ui.goFurther}</FieldLabel>
          <ul className="mt-2 space-y-2">
            {lesson.further.map((link) => (
              <li key={link.to}>
                <a href={localeHref(link.to, locale)} className="text-lapis-deep underline decoration-gold/50 hover:text-ruby">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <nav className="mt-12 flex flex-wrap justify-between gap-4 border-t border-gold/30 pt-8 text-sm">
          {previous ? (
            <AcademyLink
              href={localeHref(`/academy/${lesson.course}/${previous.slug}`, locale)}
              className="inline-flex items-center gap-2 text-lapis-deep hover:text-ruby"
            >
              <ArrowLeft className="h-4 w-4" /> {previous.title}
            </AcademyLink>
          ) : (
            <a
              href={`${home}${lesson.course === "orientation" ? "#begin" : "#doors"}`}
              className="inline-flex items-center gap-2 text-lapis-deep hover:text-ruby"
            >
              <ArrowLeft className="h-4 w-4" /> {ui.backToTuraniya}
            </a>
          )}
          {next ? (
            <AcademyLink
              href={localeHref(`/academy/${lesson.course}/${next.slug}`, locale)}
              className="inline-flex items-center gap-2 text-lapis-deep hover:text-ruby"
            >
              {next.title} <ArrowRight className="h-4 w-4" />
            </AcademyLink>
          ) : (
            <a href={`${home}#doors`} className="inline-flex items-center gap-2 text-lapis-deep hover:text-ruby">
              {lesson.course === "orientation" ? ui.chooseDoor : ui.backToCourse} <ArrowRight className="h-4 w-4" />
            </a>
          )}
        </nav>
      </article>
    </div>
  );
}

export function ParsaLessonView({ english, locale }: { english: ReadingLesson; locale: Locale }) {
  const ui = academyUi[locale];
  const { lesson, translated } = localizeParsa(english, locale);
  const moduleLessons = parsaLessons.filter((entry) => entry.module === lesson.module);
  const index = moduleLessons.findIndex((entry) => entry.slug === lesson.slug);
  const prevEn =
    moduleLessons[index - 1] ?? parsaLessons.filter((entry) => entry.module === lesson.module - 1).at(-1);
  const nextEn = moduleLessons[index + 1] ?? parsaLessons.find((entry) => entry.module === lesson.module + 1);
  const previous = prevEn && localizeParsa(prevEn, locale).lesson;
  const next = nextEn && localizeParsa(nextEn, locale).lesson;
  const module = turaniyaContent[locale].courseOne.modules.find((entry) => entry.number === lesson.module);
  const courseHome = `${localeHref("/academy", locale)}#course-one`;

  return (
    <div>
      <PageHeader
        eyebrow={`${ui.brand} · ${parsaCourseName[locale]} · ${ui.module(lesson.module)} · ${ui.lessonOf(lesson.number, moduleLessons.length)}`}
        title={lesson.title}
        intro={module ? `${module.title}. ${ui.printedPagesLong(lesson.pages)}` : ui.printedPagesLong(lesson.pages)}
      />
      <article className="mx-auto max-w-3xl px-5 py-12 lg:px-8">
        <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.18em] text-stone">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" /> {ui.aboutMinutes(lesson.minutes)}
          </span>
          <span className="border border-gold/40 px-2.5 py-1">{ui.status[lesson.status]}</span>
        </div>
        <p className="mt-6 border-l-2 border-gold/50 pl-4 text-sm leading-relaxed text-stone">{ui.parsaNote}</p>
        <TranslationNote locale={locale} translated={translated} />

        <LessonMarkdown source={lesson.body} />

        <section className="mt-14">
          <h2 className="font-serif text-3xl text-lapis-deep">{ui.checkReading}</h2>
          <div className="mt-6">
            <LessonCheck id={`parsa/${lesson.slug}`} questions={lesson.checks} locale={locale} />
          </div>
        </section>

        <section className="mt-12 border-t border-gold/30 pt-8">
          <FieldLabel>{ui.goFurther}</FieldLabel>
          <ul className="mt-2 space-y-2">
            <li>
              <a href="/journal/parsa-decisive-discourse" className="text-lapis-deep underline decoration-gold/50 hover:text-ruby">
                {ui.parsaArticle}
              </a>
            </li>
            <li>
              <a href={courseHome} className="text-lapis-deep underline decoration-gold/50 hover:text-ruby">
                {ui.allModules}
              </a>
            </li>
          </ul>
        </section>

        <nav className="mt-12 flex flex-wrap justify-between gap-4 border-t border-gold/30 pt-8 text-sm">
          {previous ? (
            <AcademyLink
              href={localeHref(`/academy/parsa/${previous.slug}`, locale)}
              className="inline-flex items-center gap-2 text-lapis-deep hover:text-ruby"
            >
              <ArrowLeft className="h-4 w-4" /> {previous.title}
            </AcademyLink>
          ) : (
            <a href={courseHome} className="inline-flex items-center gap-2 text-lapis-deep hover:text-ruby">
              <ArrowLeft className="h-4 w-4" /> {ui.theCourse}
            </a>
          )}
          {next ? (
            <AcademyLink
              href={localeHref(`/academy/parsa/${next.slug}`, locale)}
              className="inline-flex items-center gap-2 text-lapis-deep hover:text-ruby"
            >
              {next.title} <ArrowRight className="h-4 w-4" />
            </AcademyLink>
          ) : (
            <a href={courseHome} className="inline-flex items-center gap-2 text-lapis-deep hover:text-ruby">
              {ui.backToCourse} <ArrowRight className="h-4 w-4" />
            </a>
          )}
        </nav>
      </article>
    </div>
  );
}
