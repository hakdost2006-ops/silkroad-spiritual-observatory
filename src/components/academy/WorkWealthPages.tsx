import { FieldLabel, PageHeader } from "../ui-primitives";
import { RichMarkdown, markdownSections } from "../RichMarkdown";
import { workWealthAbout, workWealthLessons, workWealthMeta, type WorkWealthLesson } from "../../data/work-and-wealth";
import { academyUi } from "../../i18n/academy-ui";
import { localeHref, type Locale } from "../../i18n/locale";

const base = "/academy/work-and-wealth";

const notice: Record<Locale, string | null> = {
  en: null,
  uz: "Bu kurs hozircha ingliz tilida. O‘zbekcha tarjimasi tayyorlanmoqda.",
  ru: "Этот курс пока на английском языке. Русский перевод готовится.",
};

function Notice({ locale }: { locale: Locale }) {
  return notice[locale] ? (
    <p className="mb-8 border border-gold/40 bg-parchment p-4 text-sm text-stone">{notice[locale]}</p>
  ) : null;
}

export function WorkWealthCoursePage({ locale }: { locale: Locale }) {
  return (
    <div>
      <PageHeader
        eyebrow={`${academyUi[locale].brand} · ${workWealthMeta.eyebrow}`}
        title={workWealthMeta.title}
        intro={workWealthMeta.intro}
      />
      <article className="mx-auto max-w-3xl px-5 py-12 lg:px-8">
        <Notice locale={locale} />
        <section aria-label="Lessons" className="border border-gold/30 bg-parchment p-5">
          <FieldLabel>Ten lessons</FieldLabel>
          <ol className="mt-3 space-y-3">
            {workWealthLessons.map((l) => (
              <li key={l.slug}>
                <a href={localeHref(`${base}/${l.slug}`, locale)} className="group block">
                  <span className="font-serif text-xl text-lapis-deep group-hover:text-ruby">
                    {l.number}. {l.title}
                  </span>
                  <span className="mt-1 block text-sm text-stone">{l.question}</span>
                </a>
              </li>
            ))}
          </ol>
        </section>
        <h2 className="mt-14 border-t border-gold/30 pt-10 font-serif text-3xl text-lapis-deep">About this course</h2>
        <RichMarkdown source={workWealthAbout} />
        <a href={`${localeHref("/academy", locale)}#doors`} className="mt-12 inline-block text-lapis-deep hover:text-ruby">
          ← Turaniya
        </a>
      </article>
    </div>
  );
}

export function WorkWealthLessonPage({ lesson, locale }: { lesson: WorkWealthLesson; locale: Locale }) {
  const i = workWealthLessons.findIndex((l) => l.slug === lesson.slug);
  const prev = workWealthLessons[i - 1];
  const next = workWealthLessons[i + 1];
  const sections = markdownSections(lesson.body);
  return (
    <div>
      <PageHeader
        eyebrow={`${academyUi[locale].brand} · ${workWealthMeta.title} · Lesson ${lesson.number}`}
        title={lesson.title}
        intro={lesson.question}
      />
      <article className="mx-auto max-w-3xl px-5 py-12 lg:px-8">
        <Notice locale={locale} />
        <nav aria-label="Contents" className="border border-gold/30 bg-parchment p-5">
          <FieldLabel>Contents</FieldLabel>
          <ol className="mt-2 space-y-1 text-sm">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-lapis-deep hover:text-ruby">
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <RichMarkdown source={lesson.body} />
        <nav aria-label="Lesson navigation" className="mt-16 flex flex-wrap justify-between gap-4 border-t-2 border-gold pt-8">
          {prev ? (
            <a href={localeHref(`${base}/${prev.slug}`, locale)} className="text-lapis-deep hover:text-ruby">
              ← {prev.number}. {prev.title}
            </a>
          ) : (
            <span />
          )}
          <a href={localeHref(base, locale)} className="text-lapis-deep hover:text-ruby">
            All lessons
          </a>
          {next ? (
            <a href={localeHref(`${base}/${next.slug}`, locale)} className="text-lapis-deep hover:text-ruby">
              {next.number}. {next.title} →
            </a>
          ) : (
            <span />
          )}
        </nav>
      </article>
    </div>
  );
}
