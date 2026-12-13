import { createFileRoute, notFound } from "@tanstack/react-router";
import { WorkWealthLessonPage } from "../components/academy/WorkWealthPages";
import { workWealthLessons, workWealthMeta } from "../data/work-and-wealth";
import { academyHead } from "../i18n/academy-head";

export const Route = createFileRoute("/academy_/work-and-wealth/$slug")({
  loader: ({ params }) => {
    const lesson = workWealthLessons.find((entry) => entry.slug === params.slug);
    if (!lesson) throw notFound();
    return { lesson };
  },
  head: ({ loaderData }) =>
    loaderData
      ? academyHead(
          "en",
          `/academy/work-and-wealth/${loaderData.lesson.slug}`,
          `Lesson ${loaderData.lesson.number}. ${loaderData.lesson.title} — ${workWealthMeta.title} — Turaniya`,
          `${workWealthMeta.title}, lesson ${loaderData.lesson.number}: ${loaderData.lesson.question}`,
        )
      : {},
  component: () => <WorkWealthLessonPage lesson={Route.useLoaderData().lesson} locale="en" />,
});
