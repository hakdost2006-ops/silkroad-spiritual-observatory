import { createFileRoute, notFound } from "@tanstack/react-router";
import { WorkWealthLessonPage } from "../components/academy/WorkWealthPages";
import { workWealthLessons, workWealthMeta } from "../data/work-and-wealth";
import { academyHead } from "../i18n/academy-head";
import type { TranslatedLocale } from "../i18n/locale";

export const Route = createFileRoute("/$locale/academy_/work-and-wealth/$slug")({
  loader: ({ params }) => {
    const lesson = workWealthLessons.find((entry) => entry.slug === params.slug);
    if (!lesson) throw notFound();
    return { lesson };
  },
  head: ({ params, loaderData }) =>
    loaderData
      ? academyHead(
          params.locale as TranslatedLocale,
          `/academy/work-and-wealth/${loaderData.lesson.slug}`,
          `Lesson ${loaderData.lesson.number}. ${loaderData.lesson.title} — ${workWealthMeta.title} — Turaniya`,
          `${workWealthMeta.title}, lesson ${loaderData.lesson.number}: ${loaderData.lesson.question}`,
        )
      : {},
  component: LocalizedLesson,
});

function LocalizedLesson() {
  const { locale } = Route.useParams();
  return <WorkWealthLessonPage lesson={Route.useLoaderData().lesson} locale={locale as TranslatedLocale} />;
}
