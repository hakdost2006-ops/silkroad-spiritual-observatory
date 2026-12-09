import { createFileRoute } from "@tanstack/react-router";
import { VirdPage, virdUi } from "../components/academy/VirdPage";
import { academyHead } from "../i18n/academy-head";
import type { TranslatedLocale } from "../i18n/locale";

export const Route = createFileRoute("/$locale/academy_/vird")({
  head: ({ params }) => {
    const locale = params.locale as TranslatedLocale;
    return academyHead(locale, "/academy/vird", `${virdUi[locale].title} — Sufi Atlas`, virdUi[locale].metaDescription);
  },
  component: LocalizedVird,
});

function LocalizedVird() {
  const { locale } = Route.useParams();
  return <VirdPage locale={locale as TranslatedLocale} />;
}
