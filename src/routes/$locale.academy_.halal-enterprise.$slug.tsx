import { createFileRoute, notFound } from "@tanstack/react-router";
import { LessonPage, halalEnterpriseCourse, plainTitle } from "../components/academy/WorkWealthPages";
import { halalEnterpriseLessons, halalEnterpriseMeta } from "../data/halal-enterprise";
import { academyHead } from "../i18n/academy-head";
import type { TranslatedLocale } from "../i18n/locale";

export const Route = createFileRoute("/$locale/academy_/halal-enterprise/$slug")({
  loader: ({ params }) => {
    const lesson = halalEnterpriseLessons.find((entry) => entry.slug === params.slug);
    if (!lesson) throw notFound();
    return { lesson };
  },
  head: ({ params, loaderData }) =>
    loaderData
      ? academyHead(
          params.locale as TranslatedLocale,
          `/academy/halal-enterprise/${loaderData.lesson.slug}`,
          `Lesson ${loaderData.lesson.number}. ${plainTitle(loaderData.lesson.title)} — ${halalEnterpriseMeta.title} — Turaniya`,
          `${halalEnterpriseMeta.title}, lesson ${loaderData.lesson.number}: ${plainTitle(loaderData.lesson.question)}`,
        )
      : {},
  component: LocalizedLesson,
});

function LocalizedLesson() {
  const { locale } = Route.useParams();
  return <LessonPage course={halalEnterpriseCourse} lesson={Route.useLoaderData().lesson} locale={locale as TranslatedLocale} />;
}
