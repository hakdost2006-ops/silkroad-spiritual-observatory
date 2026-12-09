import { createFileRoute, notFound } from "@tanstack/react-router";
import { ParsaLessonView } from "../components/academy/LessonViews";
import { parsaLessons } from "../data/parsa-lessons";
import { localizeParsa, parsaCourseName } from "../i18n/academy-lessons";
import { academyHead } from "../i18n/academy-head";
import { academyUi } from "../i18n/academy-ui";
import type { TranslatedLocale } from "../i18n/locale";

export const Route = createFileRoute("/$locale/academy_/parsa/$slug")({
  loader: ({ params }) => {
    const lesson = parsaLessons.find((entry) => entry.slug === params.slug);
    if (!lesson) throw notFound();
    return { lesson };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return {};
    const locale = params.locale as TranslatedLocale;
    const { lesson } = localizeParsa(loaderData.lesson, locale);
    const ui = academyUi[locale];
    return academyHead(
      locale,
      `/academy/parsa/${lesson.slug}`,
      `${lesson.title} — ${parsaCourseName[locale]} — ${ui.brand}`,
      `${ui.module(lesson.module)} · ${ui.lessonOf(lesson.number, 4)} · ${ui.printedPagesLong(lesson.pages)}`,
    );
  },
  component: LocalizedParsa,
});

function LocalizedParsa() {
  const { locale } = Route.useParams();
  return <ParsaLessonView english={Route.useLoaderData().lesson} locale={locale as TranslatedLocale} />;
}
