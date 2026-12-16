import { createFileRoute, notFound } from "@tanstack/react-router";
import { FortyDayLesson } from "../components/academy/FortyDaysPages";
import { fortyDaysMeta } from "../data/forty-days";
import { fortyDays } from "../data/forty-days-days";
import { academyHead } from "../i18n/academy-head";

export const Route = createFileRoute("/academy_/forty-days/$day")({
  loader: ({ params }) => {
    const day = fortyDays.find((entry) => String(entry.day) === params.day);
    if (!day) throw notFound();
    return { day };
  },
  head: ({ loaderData }) =>
    loaderData
      ? academyHead(
          "en",
          `/academy/forty-days/${loaderData.day.day}`,
          `Day ${loaderData.day.day}. ${loaderData.day.master.en}: ${loaderData.day.title.en} — ${fortyDaysMeta.title.en}`,
          `${fortyDaysMeta.title.en}, day ${loaderData.day.day}: ${loaderData.day.master.en}. ${loaderData.day.title.en}.`,
        )
      : {},
  component: function Lesson() {
    const { day } = Route.useLoaderData();
    return <FortyDayLesson key={day.day} day={day} locale="en" />;
  },
});
