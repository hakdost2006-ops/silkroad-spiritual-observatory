import { createFileRoute, notFound } from "@tanstack/react-router";
import { LessonPage, halalEnterpriseCourse, plainTitle } from "../components/academy/WorkWealthPages";
import { halalEnterpriseLessons, halalEnterpriseMeta } from "../data/halal-enterprise";
import { academyHead } from "../i18n/academy-head";

export const Route = createFileRoute("/academy_/halal-enterprise/$slug")({
  loader: ({ params }) => {
    const lesson = halalEnterpriseLessons.find((entry) => entry.slug === params.slug);
    if (!lesson) throw notFound();
    return { lesson };
  },
  head: ({ loaderData }) =>
    loaderData
      ? academyHead(
          "en",
          `/academy/halal-enterprise/${loaderData.lesson.slug}`,
          `Lesson ${loaderData.lesson.number}. ${plainTitle(loaderData.lesson.title)} — ${halalEnterpriseMeta.title} — Turaniya`,
          `${halalEnterpriseMeta.title}, lesson ${loaderData.lesson.number}: ${plainTitle(loaderData.lesson.question)}`,
        )
      : {},
  component: () => <LessonPage course={halalEnterpriseCourse} lesson={Route.useLoaderData().lesson} locale="en" />,
});
