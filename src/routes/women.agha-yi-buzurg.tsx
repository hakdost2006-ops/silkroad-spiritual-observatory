import { createFileRoute } from "@tanstack/react-router";
import { AghaBuzurgPage } from "../components/women/WomenPages";
import { aghaMeta } from "../data/women-agha-buzurg";

export const Route = createFileRoute("/women/agha-yi-buzurg")({
  head: () => ({
    meta: [
      { title: "Agha-yi Buzurg, the Great Lady of Bukhara — Sufi Atlas" },
      { name: "description", content: aghaMeta.description },
      { property: "og:title", content: "Agha-yi Buzurg, the Great Lady of Bukhara" },
      { property: "og:description", content: aghaMeta.description },
    ],
  }),
  component: AghaBuzurgPage,
});
