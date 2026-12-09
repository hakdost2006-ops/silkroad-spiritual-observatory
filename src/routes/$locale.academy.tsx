import { createFileRoute } from "@tanstack/react-router";
import { TuraniyaPage } from "../components/academy/TuraniyaPage";
import { academyIndexHead } from "../i18n/academy-head";
import type { TranslatedLocale } from "../i18n/locale";

export const Route = createFileRoute("/$locale/academy")({
  head: ({ params }) => academyIndexHead(params.locale as TranslatedLocale),
  component: LocalizedTuraniya,
});

function LocalizedTuraniya() {
  const { locale } = Route.useParams();
  return <TuraniyaPage locale={locale as TranslatedLocale} />;
}
