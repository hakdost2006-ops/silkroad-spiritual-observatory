import { createFileRoute } from "@tanstack/react-router";
import { WomenLessonPage } from "../components/women/WomenPages";
import { womenLessonMeta } from "../data/women-lesson";
import { academyHead } from "../i18n/academy-head";
import type { TranslatedLocale } from "../i18n/locale";

export const Route = createFileRoute("/$locale/academy_/women")({
  head: ({ params }) =>
    academyHead(params.locale as TranslatedLocale, "/academy/women", `${womenLessonMeta.title} — Sufi Atlas`, womenLessonMeta.description),
  component: LocalizedWomenLesson,
});

function LocalizedWomenLesson() {
  const { locale } = Route.useParams();
  return <WomenLessonPage locale={locale as TranslatedLocale} />;
}
