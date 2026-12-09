import { createFileRoute, notFound } from "@tanstack/react-router";
import { LessonView } from "../components/academy/LessonViews";
import { englishLessonsOf } from "../i18n/academy-lessons";
import { academyHead } from "../i18n/academy-head";

export const Route = createFileRoute("/academy_/$course/$slug")({
  loader: ({ params }) => {
    const lesson = englishLessonsOf(params.course).find((entry) => entry.slug === params.slug);
    if (!lesson) throw notFound();
    return { lesson };
  },
  head: ({ loaderData }) =>
    loaderData
      ? academyHead(
          "en",
          `/academy/${loaderData.lesson.course}/${loaderData.lesson.slug}`,
          `${loaderData.lesson.title} — Turaniya — Sufi Atlas`,
          loaderData.lesson.question,
        )
      : {},
  component: () => <LessonView english={Route.useLoaderData().lesson} locale="en" />,
});
