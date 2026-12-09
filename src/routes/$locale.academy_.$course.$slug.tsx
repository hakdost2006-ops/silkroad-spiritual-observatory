import { createFileRoute, notFound } from "@tanstack/react-router";
import { LessonView } from "../components/academy/LessonViews";
import { englishLessonsOf, localizeLesson } from "../i18n/academy-lessons";
import { academyHead } from "../i18n/academy-head";
import { academyUi } from "../i18n/academy-ui";
import type { TranslatedLocale } from "../i18n/locale";

export const Route = createFileRoute("/$locale/academy_/$course/$slug")({
  loader: ({ params }) => {
    const lesson = englishLessonsOf(params.course).find((entry) => entry.slug === params.slug);
    if (!lesson) throw notFound();
    return { lesson };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return {};
    const locale = params.locale as TranslatedLocale;
    const { lesson } = localizeLesson(loaderData.lesson, locale);
    return academyHead(locale, `/academy/${lesson.course}/${lesson.slug}`, `${lesson.title} — ${academyUi[locale].brand} — Sufi Atlas`, lesson.question);
  },
  component: LocalizedLesson,
});

function LocalizedLesson() {
  const { locale } = Route.useParams();
  return <LessonView english={Route.useLoaderData().lesson} locale={locale as TranslatedLocale} />;
}
