import { createFileRoute, notFound } from "@tanstack/react-router";
import { FortyDayLesson } from "../components/academy/FortyDaysPages";
import { fortyDaysMeta, fortyDaysUi } from "../data/forty-days";
import { fortyDays } from "../data/forty-days-days";
import { academyHead } from "../i18n/academy-head";
import type { TranslatedLocale } from "../i18n/locale";

export const Route = createFileRoute("/$locale/academy_/forty-days/$day")({
  loader: ({ params }) => {
    const day = fortyDays.find((entry) => String(entry.day) === params.day);
    if (!day) throw notFound();
    return { day };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) return {};
    const locale = params.locale as TranslatedLocale;
    const d = loaderData.day;
    return academyHead(
      locale,
      `/academy/forty-days/${d.day}`,
      `${fortyDaysUi[locale].day} ${d.day}. ${d.master[locale]}: ${d.title[locale]} — ${fortyDaysMeta.title[locale]}`,
      `${fortyDaysMeta.title[locale]} · ${d.master[locale]}. ${d.title[locale]}.`,
    );
  },
  component: LocalizedDay,
});

function LocalizedDay() {
  const { locale } = Route.useParams();
  const { day } = Route.useLoaderData();
  return <FortyDayLesson key={day.day} day={day} locale={locale as TranslatedLocale} />;
}
