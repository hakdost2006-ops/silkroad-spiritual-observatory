import { createFileRoute } from "@tanstack/react-router";
import { SeshanbaPage } from "../components/women/WomenPages";
import { seshanbaMeta } from "../data/women-seshanba";

export const Route = createFileRoute("/women/bibi-seshanba")({
  head: () => ({
    meta: [
      { title: "Bibi Seshanba and Mushkul Kushod — Sufi Atlas" },
      { name: "description", content: seshanbaMeta.description },
      { property: "og:title", content: "Bibi Seshanba and Mushkul Kushod" },
      { property: "og:description", content: seshanbaMeta.description },
    ],
  }),
  component: SeshanbaPage,
});
