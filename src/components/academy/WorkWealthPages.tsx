import { FieldLabel, PageHeader } from "../ui-primitives";
import { RichMarkdown, markdownSections } from "../RichMarkdown";
import { workWealthAbout, workWealthLessons, workWealthMeta } from "../../data/work-and-wealth";
import { halalEnterpriseAbout, halalEnterpriseLessons, halalEnterpriseMeta } from "../../data/halal-enterprise";
import type { CourseDef, CourseLesson } from "../../data/course-types";
import { academyUi } from "../../i18n/academy-ui";
import { localeHref, type Locale } from "../../i18n/locale";

export const workWealthCourse: CourseDef = {
  base: "/academy/work-and-wealth",
  meta: { ...workWealthMeta, lessonsLabel: "Ten lessons" },
  about: workWealthAbout,
  lessons: workWealthLessons,
};

export const halalEnterpriseCourse: CourseDef = {
  base: "/academy/halal-enterprise",
  meta: halalEnterpriseMeta,
  about: halalEnterpriseAbout,
  lessons: halalEnterpriseLessons,
};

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

function groupByModule(lessons: CourseLesson[]) {
  const groups: { module?: string; lessons: CourseLesson[] }[] = [];
  for (const l of lessons) {
    const last = groups[groups.length - 1];
    if (last && last.module === l.module) last.lessons.push(l);
    else groups.push({ module: l.module, lessons: [l] });
  }
  return groups;
}

export function CoursePage({ course, locale }: { course: CourseDef; locale: Locale }) {
  const { meta, base } = course;
  return (
    <div>
      <PageHeader eyebrow={`${academyUi[locale].brand} · ${meta.eyebrow}`} title={meta.title} intro={meta.intro} />
      <article className="mx-auto max-w-3xl px-5 py-12 lg:px-8">
        <Notice locale={locale} />
        <section aria-label="Lessons" className="border border-gold/30 bg-parchment p-5">
          <FieldLabel>{meta.lessonsLabel ?? "Lessons"}</FieldLabel>
          {groupByModule(course.lessons).map((g) => (
            <div key={g.module ?? "all"} className="mt-3">
              {g.module ? <h3 className="mt-4 font-serif text-lg text-ruby">{g.module}</h3> : null}
              <ol className="mt-3 space-y-3">
                {g.lessons.map((l) => (
                  <li key={l.slug}>
                    <a href={localeHref(`${base}/${l.slug}`, locale)} className="group block">
                      <span className="font-serif text-xl text-lapis-deep group-hover:text-ruby">
                        {l.number}. <RichInline text={l.title} />
                      </span>
                      <span className="mt-1 block text-sm text-stone">
                        <RichInline text={l.question} />
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </section>
        <h2 className="mt-14 border-t border-gold/30 pt-10 font-serif text-3xl text-lapis-deep">About this course</h2>
        <RichMarkdown source={course.about} />
        <a href={`${localeHref("/academy", locale)}#doors`} className="mt-12 inline-block text-lapis-deep hover:text-ruby">
          ← Turaniya
        </a>
      </article>
    </div>
  );
}

// Lesson titles may carry *italic* terms (e.g. *muḍāraba*).
function RichInline({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return (
    <>
      {parts.map((p, i) => (p.startsWith("*") && p.endsWith("*") && p.length > 2 ? <em key={i}>{p.slice(1, -1)}</em> : p))}
    </>
  );
}

export const plainTitle = (t: string) => t.replace(/\*/g, "");

export function LessonPage({ course, lesson, locale }: { course: CourseDef; lesson: CourseLesson; locale: Locale }) {
  const { lessons, base, meta } = course;
  const i = lessons.findIndex((l) => l.slug === lesson.slug);
  const prev = lessons[i - 1];
  const next = lessons[i + 1];
  const sections = markdownSections(lesson.body);
  return (
    <div>
      <PageHeader
        eyebrow={`${academyUi[locale].brand} · ${meta.title} · Lesson ${lesson.number}`}
        title={plainTitle(lesson.title)}
        intro={plainTitle(lesson.question)}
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
              ← {prev.number}. {plainTitle(prev.title)}
            </a>
          ) : (
            <span />
          )}
          <a href={localeHref(base, locale)} className="text-lapis-deep hover:text-ruby">
            All lessons
          </a>
          {next ? (
            <a href={localeHref(`${base}/${next.slug}`, locale)} className="text-lapis-deep hover:text-ruby">
              {next.number}. {plainTitle(next.title)} →
            </a>
          ) : (
            <span />
          )}
        </nav>
      </article>
    </div>
  );
}

export function WorkWealthCoursePage({ locale }: { locale: Locale }) {
  return <CoursePage course={workWealthCourse} locale={locale} />;
}

export function WorkWealthLessonPage({ lesson, locale }: { lesson: CourseLesson; locale: Locale }) {
  return <LessonPage course={workWealthCourse} lesson={lesson} locale={locale} />;
}
