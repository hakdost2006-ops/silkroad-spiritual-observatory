import { createFileRoute } from "@tanstack/react-router";
import { WomenHubPage } from "../components/women/WomenPages";
import { womenHubMeta } from "../data/women-hub";

export const Route = createFileRoute("/women/")({
  head: () => ({
    meta: [
      { title: "Women of the Path: Women in Sufism — Sufi Atlas" },
      { name: "description", content: womenHubMeta.description },
      { property: "og:title", content: "Women of the Path: Women in Sufism" },
      { property: "og:description", content: womenHubMeta.description },
    ],
  }),
  component: WomenHubPage,
});
