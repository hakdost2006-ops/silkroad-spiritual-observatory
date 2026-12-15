import { createFileRoute } from "@tanstack/react-router";
import { CoursePage, halalEnterpriseCourse } from "../components/academy/WorkWealthPages";
import { halalEnterpriseMeta } from "../data/halal-enterprise";
import { academyHead } from "../i18n/academy-head";
import type { TranslatedLocale } from "../i18n/locale";

export const Route = createFileRoute("/$locale/academy_/halal-enterprise/")({
  head: ({ params }) =>
    academyHead(
      params.locale as TranslatedLocale,
      "/academy/halal-enterprise",
      `${halalEnterpriseMeta.title} — Turaniya — Sufi Atlas`,
      halalEnterpriseMeta.description,
    ),
  component: LocalizedCourse,
});

function LocalizedCourse() {
  const { locale } = Route.useParams();
  return <CoursePage course={halalEnterpriseCourse} locale={locale as TranslatedLocale} />;
}
