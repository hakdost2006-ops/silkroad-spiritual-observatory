import { createFileRoute } from "@tanstack/react-router";
import { NafasPage, nafasUi } from "../components/academy/NafasPage";
import { academyHead } from "../i18n/academy-head";
import type { TranslatedLocale } from "../i18n/locale";

export const Route = createFileRoute("/$locale/academy_/nafas")({
  head: ({ params }) => {
    const locale = params.locale as TranslatedLocale;
    return academyHead(locale, "/academy/nafas", `${nafasUi[locale].title} — Sufi Atlas`, nafasUi[locale].metaDescription);
  },
  component: LocalizedNafas,
});

function LocalizedNafas() {
  const { locale } = Route.useParams();
  return <NafasPage locale={locale as TranslatedLocale} />;
}
