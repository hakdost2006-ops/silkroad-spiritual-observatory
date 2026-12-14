import { createFileRoute } from "@tanstack/react-router";
import { FortyDaysCoursePage } from "../components/academy/FortyDaysPages";
import { fortyDaysMeta } from "../data/forty-days";
import { academyHead } from "../i18n/academy-head";

export const Route = createFileRoute("/academy_/forty-days/")({
  head: () => academyHead("en", "/academy/forty-days", `${fortyDaysMeta.title.en} — Turaniya — Sufi Atlas`, fortyDaysMeta.description.en),
  component: () => <FortyDaysCoursePage locale="en" />,
});
