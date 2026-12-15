import { createFileRoute } from "@tanstack/react-router";
import { CoursePage, halalEnterpriseCourse } from "../components/academy/WorkWealthPages";
import { halalEnterpriseMeta } from "../data/halal-enterprise";
import { academyHead } from "../i18n/academy-head";

export const Route = createFileRoute("/academy_/halal-enterprise/")({
  head: () => academyHead("en", "/academy/halal-enterprise", `${halalEnterpriseMeta.title} — Turaniya — Sufi Atlas`, halalEnterpriseMeta.description),
  component: () => <CoursePage course={halalEnterpriseCourse} locale="en" />,
});
