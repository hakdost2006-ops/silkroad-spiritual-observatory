import { createFileRoute } from "@tanstack/react-router";
import { WorkWealthCoursePage } from "../components/academy/WorkWealthPages";
import { workWealthMeta } from "../data/work-and-wealth";
import { academyHead } from "../i18n/academy-head";

export const Route = createFileRoute("/academy_/work-and-wealth/")({
  head: () => academyHead("en", "/academy/work-and-wealth", `${workWealthMeta.title} — Turaniya — Sufi Atlas`, workWealthMeta.description),
  component: () => <WorkWealthCoursePage locale="en" />,
});
