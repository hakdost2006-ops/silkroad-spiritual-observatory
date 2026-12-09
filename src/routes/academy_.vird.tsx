import { createFileRoute } from "@tanstack/react-router";
import { VirdPage, virdUi } from "../components/academy/VirdPage";
import { academyHead } from "../i18n/academy-head";

export const Route = createFileRoute("/academy_/vird")({
  head: () => academyHead("en", "/academy/vird", `${virdUi.en.title} — Sufi Atlas`, virdUi.en.metaDescription),
  component: () => <VirdPage locale="en" />,
});
