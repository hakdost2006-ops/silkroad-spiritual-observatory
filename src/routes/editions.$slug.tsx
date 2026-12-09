import { createFileRoute } from "@tanstack/react-router";
import { LibraryEntry } from "../components/LibraryEditions";
import { libraryUi, libraryWorks } from "../data/atlas-library";
import { academyHead } from "../i18n/academy-head";

export const Route = createFileRoute("/editions/$slug")({
  head: ({ params }) => {
    const work = libraryWorks.find((w) => w.slug === params.slug);
    return academyHead(
      "en",
      `/editions/${params.slug}`,
      `${work ? `${work.title} (${work.original})` : libraryUi.en.title} — Sufi Atlas`,
      work ? work.about.en : libraryUi.en.metaDescription,
    );
  },
  component: Entry,
});

function Entry() {
  const { slug } = Route.useParams();
  return <LibraryEntry slug={slug} locale="en" />;
}
