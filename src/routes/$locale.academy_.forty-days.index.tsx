import { createFileRoute } from "@tanstack/react-router";
import { FortyDaysCoursePage } from "../components/academy/FortyDaysPages";
import { fortyDaysMeta } from "../data/forty-days";
import { academyHead } from "../i18n/academy-head";
import type { TranslatedLocale } from "../i18n/locale";

export const Route = createFileRoute("/$locale/academy_/forty-days/")({
  head: ({ params }) => {
    const locale = params.locale as TranslatedLocale;
    return academyHead(locale, "/academy/forty-days", `${fortyDaysMeta.title[locale]} — Turaniya — Sufi Atlas`, fortyDaysMeta.description[locale]);
  },
  component: LocalizedCourse,
});

function LocalizedCourse() {
  const { locale } = Route.useParams();
  return <FortyDaysCoursePage locale={locale as TranslatedLocale} />;
}
