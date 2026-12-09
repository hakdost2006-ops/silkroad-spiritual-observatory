import { createFileRoute } from "@tanstack/react-router";
import { LibraryEntry } from "../components/LibraryEditions";
import { libraryUi, libraryWorks } from "../data/atlas-library";
import { academyHead } from "../i18n/academy-head";
import type { TranslatedLocale } from "../i18n/locale";

export const Route = createFileRoute("/$locale/editions/$slug")({
  head: ({ params }) => {
    const locale = params.locale as TranslatedLocale;
    const work = libraryWorks.find((w) => w.slug === params.slug);
    return academyHead(
      locale,
      `/editions/${params.slug}`,
      `${work ? `${work.title} (${work.original})` : libraryUi[locale].title} — Sufi Atlas`,
      work ? work.about[locale] : libraryUi[locale].metaDescription,
    );
  },
  component: LocalizedEntry,
});

function LocalizedEntry() {
  const { locale, slug } = Route.useParams();
  return <LibraryEntry slug={slug} locale={locale as TranslatedLocale} />;
}
