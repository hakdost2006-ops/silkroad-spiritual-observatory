import { createFileRoute } from "@tanstack/react-router";
import { LibraryIndex } from "../components/LibraryEditions";
import { libraryUi } from "../data/atlas-library";
import { academyHead } from "../i18n/academy-head";

export const Route = createFileRoute("/editions/")({
  head: () => academyHead("en", "/editions", `${libraryUi.en.title} — Sufi Atlas`, libraryUi.en.metaDescription),
  component: () => <LibraryIndex locale="en" />,
});
