import { createFileRoute } from "@tanstack/react-router";
import { WomenLessonPage } from "../components/women/WomenPages";
import { womenLessonMeta } from "../data/women-lesson";
import { academyHead } from "../i18n/academy-head";

export const Route = createFileRoute("/academy_/women")({
  head: () => academyHead("en", "/academy/women", `${womenLessonMeta.title} — Sufi Atlas`, womenLessonMeta.description),
  component: () => <WomenLessonPage locale="en" />,
});
