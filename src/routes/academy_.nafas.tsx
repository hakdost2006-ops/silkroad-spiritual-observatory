import { createFileRoute } from "@tanstack/react-router";
import { NafasPage, nafasUi } from "../components/academy/NafasPage";
import { academyHead } from "../i18n/academy-head";

export const Route = createFileRoute("/academy_/nafas")({
  head: () => academyHead("en", "/academy/nafas", `${nafasUi.en.title} — Sufi Atlas`, nafasUi.en.metaDescription),
  component: () => <NafasPage locale="en" />,
});
