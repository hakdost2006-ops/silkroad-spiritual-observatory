import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpenText, CheckCircle2, Lock, ShieldCheck } from "lucide-react";
import { useProgress } from "../LessonCheck";
import turaniyaHeader from "../../assets/turaniya-academy-header.webp";
import { Ornament, Panel, SectionHeader, FieldLabel } from "../ui-primitives";
import { academyUi } from "../../i18n/academy-ui";
import { fortyDaysMeta, fortyDaysUi } from "../../data/forty-days";
import { turaniyaContent } from "../../i18n/turaniya-content";
import { localizedLessonsOf, localizedParsa } from "../../i18n/academy-lessons";
import { chrome, localeHref, type Locale } from "../../i18n/locale";

// Router link for a path that may carry a locale prefix.
export function AcademyLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <Link to={href as never} className={className}>
      {children}
    </Link>
  );
}

function OrientationList({ locale }: { locale: Locale }) {
  const ui = academyUi[locale];
  const progress = useProgress();
  const lessons = localizedLessonsOf("orientation", locale);
  const completed = lessons.filter((lesson) => progress[`orientation/${lesson.slug}`]).length;
  return (
    <>
      <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {lessons.map((lesson) => {
          const done = progress[`orientation/${lesson.slug}`];
          return (
            <li key={lesson.slug}>
              <AcademyLink
                href={localeHref(`/academy/orientation/${lesson.slug}`, locale)}
                className="group flex h-full flex-col border border-gold/25 bg-card p-5 transition-colors hover:border-gold"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl text-gold">
                    {String(lesson.number).padStart(2, "0")}
                  </span>
                  {done && <CheckCircle2 className="h-5 w-5 text-lapis-deep" aria-label={ui.completed} />}
                </div>
                <h3 className="mt-2 font-serif text-2xl leading-tight text-lapis-deep group-hover:text-ruby">
                  {lesson.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-stone">{lesson.question}</p>
                <span className="mt-4 text-xs uppercase tracking-[0.18em] text-stone">
                  {lesson.minutes} {ui.min} · {ui.begin}
                </span>
              </AcademyLink>
            </li>
          );
        })}
      </ol>
      <p className="mt-6 text-sm text-stone">
        {completed > 0 ? ui.completedOf(completed, lessons.length) : ui.draftsNote}
      </p>
    </>
  );
}

function ModuleLessons({ module, locale }: { module: number; locale: Locale }) {
  const ui = academyUi[locale];
  const progress = useProgress();
  const lessons = localizedParsa(locale).filter((lesson) => lesson.module === module);
  if (!lessons.length) return null;
  return (
    <ol className="mt-4 space-y-1.5 border-t border-gold/20 pt-3 text-sm">
      {lessons.map((lesson) => (
        <li key={lesson.slug} className="flex items-center gap-2">
          <span className="w-5 text-gold">{lesson.number}.</span>
          <AcademyLink
            href={localeHref(`/academy/parsa/${lesson.slug}`, locale)}
            className="text-lapis-deep underline decoration-gold/40 hover:text-ruby"
          >
            {lesson.title}
          </AcademyLink>
          {progress[`parsa/${lesson.slug}`] && (
            <CheckCircle2 className="h-4 w-4 text-lapis-deep" aria-label={ui.completed} />
          )}
        </li>
      ))}
    </ol>
  );
}

function FoundationCourse({ locale }: { locale: Locale }) {
  const ui = academyUi[locale];
  const progress = useProgress();
  return (
    <div className="mt-10 border border-gold bg-card p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <FieldLabel>{ui.foundationLabel}</FieldLabel>
          <h3 className="font-serif text-3xl text-lapis-deep">{ui.foundationTitle}</h3>
        </div>
        <p className="text-sm text-stone">{ui.foundationMeta}</p>
      </div>
      <p className="mt-3 max-w-3xl text-stone">{ui.foundationText}</p>
      <ol className="mt-5 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
        {localizedLessonsOf("foundation", locale).map((lesson) => (
          <li key={lesson.slug} className="flex items-center gap-2">
            <span className="w-5 text-gold">{lesson.number}.</span>
            <AcademyLink
              href={localeHref(`/academy/foundation/${lesson.slug}`, locale)}
              className="text-lapis-deep underline decoration-gold/40 hover:text-ruby"
            >
              {lesson.title}
            </AcademyLink>
            {progress[`foundation/${lesson.slug}`] && (
              <CheckCircle2 className="h-4 w-4 text-lapis-deep" aria-label={ui.completed} />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

function HojaCourse({ locale }: { locale: Locale }) {
  const ui = academyUi[locale];
  const progress = useProgress();
  return (
    <div className="mt-10 border border-gold/40 bg-card p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <FieldLabel>{ui.hojaLabel}</FieldLabel>
          <h3 className="font-serif text-3xl text-lapis-deep">{ui.hojaTitle}</h3>
        </div>
        <p className="text-sm text-stone">{ui.hojaMeta}</p>
      </div>
      <p className="mt-3 max-w-3xl text-stone">{ui.hojaText}</p>
      <ol className="mt-5 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
        {localizedLessonsOf("hoja", locale).map((lesson) => (
          <li key={lesson.slug} className="flex items-center gap-2">
            <span className="w-5 text-gold">{lesson.number}.</span>
            <AcademyLink
              href={localeHref(`/academy/hoja/${lesson.slug}`, locale)}
              className="text-lapis-deep underline decoration-gold/40 hover:text-ruby"
            >
              {lesson.title}
            </AcademyLink>
            {progress[`hoja/${lesson.slug}`] && (
              <CheckCircle2 className="h-4 w-4 text-lapis-deep" aria-label={ui.completed} />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function TuraniyaPage({ locale }: { locale: Locale }) {
  const ui = academyUi[locale];
  const { tiers, doors, nameLessonParts, courseOne, modernThemes, lettersCourse } = turaniyaContent[locale];
  return (
    <div>
      <section aria-label={ui.h1} className="border-b border-gold/35 bg-[#123430] text-ivory">
        <h1 className="sr-only">{ui.h1}</h1>
        <img
          src={turaniyaHeader}
          alt={ui.headerAlt}
          className="mx-auto block h-auto w-full max-w-[1600px]"
          loading="eager"
          fetchPriority="high"
        />
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-2xl">
            <p className="text-lg leading-relaxed text-ivory/80">{ui.heroText}</p>
            {locale !== "en" && <p className="mt-3 text-xs text-ivory/55">{chrome[locale].notice}</p>}
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#begin"
              className="inline-flex items-center gap-2 bg-gold px-5 py-3 text-lapis-deep transition-colors hover:bg-gold-soft"
            >
              {ui.whereToBegin} <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#tiers"
              className="inline-flex items-center gap-2 border border-gold/50 px-5 py-3 text-ivory transition-colors hover:border-gold"
            >
              {ui.howItWorks}
            </a>
          </div>
        </div>
      </section>

      <section id="begin" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-20 lg:px-8">
        <SectionHeader eyebrow={ui.whereToBegin} title={ui.orientationTitle} intro={ui.orientationIntro} />
        <OrientationList locale={locale} />
        <FoundationCourse locale={locale} />
      </section>

      <section id="doors" className="scroll-mt-28 border-y border-gold/25 bg-parchment py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeader eyebrow={ui.fourDoors} title={ui.doorsTitle} intro={ui.doorsIntro} />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {doors.map((door) => (
              <Panel key={door.id} className="flex flex-col">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-5xl text-gold">{door.letter}</span>
                  <h3 className="font-serif text-3xl leading-tight text-lapis-deep">{door.name}</h3>
                </div>
                <p className="mt-3 text-sm text-stone">{ui.forReaders(door.suits)}</p>
                <div className="mt-6">
                  <FieldLabel>{ui.foundationCourse}</FieldLabel>
                  <p className="font-serif text-xl text-lapis-deep">{door.foundation.title}</p>
                  {door.id === "letters" ? (
                    <ol className="mt-2 space-y-1 text-sm">
                      {lettersCourse.map((unit) => (
                        <li key={unit.href}>
                          <span className="text-gold">{unit.number}.</span>{" "}
                          <a
                            href={localeHref(unit.href, locale)}
                            className="text-lapis-deep underline decoration-gold/40 hover:text-ruby"
                          >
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
                            <AcademyLink
                              href={localeHref(
                                `/academy/parsa/${i === 0 ? "who-is-speaking" : "nothing-inward-against-the-law"}`,
                                locale,
                              )}
                              className="text-lapis-deep underline decoration-gold/40 hover:text-ruby"
                            >
                              {unit}
                            </AcademyLink>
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
                  <FieldLabel>{ui.studies}</FieldLabel>
                  <ul className="space-y-1 text-sm text-stone">
                    {door.studies.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex-1 border-t border-gold/25 pt-4">
                  <FieldLabel>{ui.advanced}</FieldLabel>
                  <p className="text-sm text-stone">{door.advanced}</p>
                </div>
                {door.id === "masters" && (
                  <a href="#course-one" className="mt-6 inline-flex items-center gap-2 text-lapis-deep hover:text-ruby">
                    {ui.seeParsa} <ArrowRight className="h-4 w-4" />
                  </a>
                )}
                {door.id === "letters" && (
                  <a href="/sciences/letters" className="mt-6 inline-flex items-center gap-2 text-lapis-deep hover:text-ruby">
                    {ui.letterPages} <ArrowRight className="h-4 w-4" />
                  </a>
                )}
                {door.id === "healing" && (
                  <p className="mt-6 text-xs leading-relaxed text-stone">{ui.healingNote}</p>
                )}
                {door.id === "names" && (
                  <a
                    href="https://abodeofasma.com"
                    className="mt-6 inline-flex items-center gap-2 text-lapis-deep hover:text-ruby"
                  >
                    {ui.asmaLink} <ArrowRight className="h-4 w-4" />
                  </a>
                )}
                {door.id === "names" && (
                  <div className="mt-6 text-sm text-stone">
                    <FieldLabel>{ui.everyNameLesson}</FieldLabel>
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
          <HojaCourse locale={locale} />
          <div className="mt-6 border border-gold/40 bg-card p-6">
            <FieldLabel>{ui.virdLabel}</FieldLabel>
            <h3 className="font-serif text-3xl text-lapis-deep">{ui.virdTitle}</h3>
            <p className="mt-3 max-w-3xl text-stone">{ui.virdText}</p>
            <AcademyLink
              href={localeHref("/academy/vird", locale)}
              className="mt-4 inline-flex items-center gap-2 text-lapis-deep hover:text-ruby"
            >
              {ui.virdOpen} <ArrowRight className="h-4 w-4" />
            </AcademyLink>
          </div>
          <div className="mt-6 border border-gold/40 bg-card p-6">
            <FieldLabel>{fortyDaysMeta.eyebrow[locale]}</FieldLabel>
            <h3 className="font-serif text-3xl text-lapis-deep">{fortyDaysMeta.title[locale]}</h3>
            <p className="mt-3 max-w-3xl text-stone">{fortyDaysMeta.description[locale]}</p>
            <AcademyLink
              href={localeHref("/academy/forty-days", locale)}
              className="mt-4 inline-flex items-center gap-2 text-lapis-deep hover:text-ruby"
            >
              {fortyDaysUi[locale].open} <ArrowRight className="h-4 w-4" />
            </AcademyLink>
          </div>
          <div className="mt-6 border border-gold/40 bg-card p-6">
            <FieldLabel>{ui.nafasLabel}</FieldLabel>
            <h3 className="font-serif text-3xl text-lapis-deep">{ui.nafasTitle}</h3>
            <p className="mt-3 max-w-3xl text-stone">{ui.nafasText}</p>
            <AcademyLink
              href={localeHref("/academy/nafas", locale)}
              className="mt-4 inline-flex items-center gap-2 text-lapis-deep hover:text-ruby"
            >
              {ui.nafasOpen} <ArrowRight className="h-4 w-4" />
            </AcademyLink>
          </div>
          <div className="mt-6 border border-gold/40 bg-card p-6">
            <FieldLabel>{ui.womenLabel}</FieldLabel>
            <h3 className="font-serif text-3xl text-lapis-deep">{ui.womenTitle}</h3>
            <p className="mt-3 max-w-3xl text-stone">{ui.womenText}</p>
            <AcademyLink
              href={localeHref("/academy/women", locale)}
              className="mt-4 inline-flex items-center gap-2 text-lapis-deep hover:text-ruby"
            >
              {ui.womenOpen} <ArrowRight className="h-4 w-4" />
            </AcademyLink>
          </div>
          <div className="mt-6 border border-gold/40 bg-card p-6">
            <FieldLabel>{ui.wealthLabel}</FieldLabel>
            <h3 className="font-serif text-3xl text-lapis-deep">{ui.wealthTitle}</h3>
            <p className="mt-3 max-w-3xl text-stone">{ui.wealthText}</p>
            <AcademyLink
              href={localeHref("/academy/work-and-wealth", locale)}
              className="mt-4 inline-flex items-center gap-2 text-lapis-deep hover:text-ruby"
            >
              {ui.wealthOpen} <ArrowRight className="h-4 w-4" />
            </AcademyLink>
          </div>
          <div className="mt-6 border border-gold/40 bg-card p-6">
            <FieldLabel>{ui.halalLabel}</FieldLabel>
            <h3 className="font-serif text-3xl text-lapis-deep">{ui.halalTitle}</h3>
            <p className="mt-3 max-w-3xl text-stone">{ui.halalText}</p>
            <AcademyLink
              href={localeHref("/academy/halal-enterprise", locale)}
              className="mt-4 inline-flex items-center gap-2 text-lapis-deep hover:text-ruby"
            >
              {ui.wealthOpen} <ArrowRight className="h-4 w-4" />
            </AcademyLink>
          </div>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-stone">{ui.namesNote}</p>
        </div>
      </section>

      <section id="tiers" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-20 lg:px-8">
        <SectionHeader eyebrow={ui.threeTiers} title={ui.tiersTitle} intro={ui.tiersIntro} />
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
              <div className="mt-1 text-xs uppercase tracking-[0.2em] text-stone">{tier.access}</div>
              <p className="mt-4 flex-1 leading-relaxed text-stone">{tier.description}</p>
              {tier.gate && (
                <div className="mt-5 border-t border-gold/25 pt-4">
                  <FieldLabel>{ui.gate}</FieldLabel>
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
              <div className="text-[11px] uppercase tracking-[0.28em] text-gold">{ui.doorAFoundation}</div>
              <h2 className="mt-3 font-serif text-5xl leading-tight text-lapis-deep">{courseOne.title}</h2>
              <p className="mt-2 font-serif text-xl text-stone">{courseOne.subtitle}</p>
              <p className="mt-6 leading-relaxed text-stone">{courseOne.description}</p>
              <p className="mt-4 text-sm text-stone">{courseOne.author}</p>
              <p className="mt-6 border-l-2 border-gold pl-4 text-sm leading-relaxed text-stone">
                {courseOne.translationNote}
              </p>
              <a
                href="/journal/parsa-decisive-discourse"
                className="mt-6 inline-flex items-center gap-2 text-lapis-deep hover:text-ruby"
              >
                {ui.readParsaArticle} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <ol className="space-y-3">
              {courseOne.modules.map((module) => (
                <li
                  key={module.number}
                  className="grid gap-4 border border-gold/25 bg-card p-5 sm:grid-cols-[auto_1fr_auto] sm:items-start"
                >
                  <span className="font-serif text-3xl text-gold">{String(module.number).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-serif text-2xl leading-tight text-lapis-deep">{module.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-stone">{module.question}</p>
                    <p className="mt-2 text-xs text-stone/70">{ui.printedPages(module.pages)}</p>
                    <ModuleLessons module={module.number} locale={locale} />
                  </div>
                  <span
                    className={`justify-self-start whitespace-nowrap border px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] ${module.status === "editor-reviewed" ? "border-lapis-deep bg-lapis-deep text-ivory" : "border-gold/40 text-stone"}`}
                  >
                    {ui.moduleStatus[module.status]}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-lapis-deep py-20 text-ivory">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-[11px] uppercase tracking-[0.28em] text-gold">{ui.whyNow}</div>
          <h2 className="mt-3 max-w-3xl font-serif text-5xl leading-tight">{ui.whyNowTitle}</h2>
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
          <span className="text-[11px] uppercase tracking-[0.28em]">{ui.isAndIsNot}</span>
        </div>
        <ul className="mt-6 space-y-3 leading-relaxed text-stone">
          {ui.isNot.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <Ornament className="my-12" />
        <p className="text-sm leading-relaxed text-stone">{ui.accountsNote}</p>
      </section>
    </div>
  );
}
