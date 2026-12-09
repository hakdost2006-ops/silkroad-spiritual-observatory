import { createFileRoute, notFound } from "@tanstack/react-router";
import { ParsaLessonView } from "../components/academy/LessonViews";
import { parsaLessons } from "../data/parsa-lessons";
import { academyHead } from "../i18n/academy-head";

export const Route = createFileRoute("/academy_/parsa/$slug")({
  loader: ({ params }) => {
    const lesson = parsaLessons.find((entry) => entry.slug === params.slug);
    if (!lesson) throw notFound();
    return { lesson };
  },
  head: ({ loaderData }) =>
    loaderData
      ? academyHead(
          "en",
          `/academy/parsa/${loaderData.lesson.slug}`,
          `${loaderData.lesson.title} — The Decisive Discourse — Turaniya`,
          `Module ${loaderData.lesson.module}, lesson ${loaderData.lesson.number}: Muhammad Parsa's Faṣl al-khiṭāb, printed pages ${loaderData.lesson.pages}.`,
        )
      : {},
  component: () => <ParsaLessonView english={Route.useLoaderData().lesson} locale="en" />,
});
