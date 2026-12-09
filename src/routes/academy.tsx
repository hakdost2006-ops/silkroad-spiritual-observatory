import { createFileRoute } from "@tanstack/react-router";
import { TuraniyaPage } from "../components/academy/TuraniyaPage";
import { academyIndexHead } from "../i18n/academy-head";

export const Route = createFileRoute("/academy")({
  head: () => academyIndexHead("en"),
  component: () => <TuraniyaPage locale="en" />,
});
