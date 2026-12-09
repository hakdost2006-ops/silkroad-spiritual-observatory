import { createFileRoute } from "@tanstack/react-router";
import { LibraryIndex } from "../components/LibraryEditions";
import { libraryUi } from "../data/atlas-library";
import { academyHead } from "../i18n/academy-head";
import type { TranslatedLocale } from "../i18n/locale";

export const Route = createFileRoute("/$locale/editions/")({
  head: ({ params }) => {
    const locale = params.locale as TranslatedLocale;
    return academyHead(locale, "/editions", `${libraryUi[locale].title} — Sufi Atlas`, libraryUi[locale].metaDescription);
  },
  component: LocalizedIndex,
});

function LocalizedIndex() {
  const { locale } = Route.useParams();
  return <LibraryIndex locale={locale as TranslatedLocale} />;
}
