import { createFileRoute } from "@tanstack/react-router";
import { WorkWealthCoursePage } from "../components/academy/WorkWealthPages";
import { workWealthMeta } from "../data/work-and-wealth";
import { academyHead } from "../i18n/academy-head";
import type { TranslatedLocale } from "../i18n/locale";

export const Route = createFileRoute("/$locale/academy_/work-and-wealth/")({
  head: ({ params }) =>
    academyHead(
      params.locale as TranslatedLocale,
      "/academy/work-and-wealth",
      `${workWealthMeta.title} — Turaniya — Sufi Atlas`,
      workWealthMeta.description,
    ),
  component: LocalizedCourse,
});

function LocalizedCourse() {
  const { locale } = Route.useParams();
  return <WorkWealthCoursePage locale={locale as TranslatedLocale} />;
}
