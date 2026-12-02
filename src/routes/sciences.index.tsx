import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHeader, Panel, FieldLabel } from "../components/ui-primitives";

export const Route = createFileRoute("/sciences/")({
  head: () => ({
    meta: [
      { title: "Sciences — Sufi Atlas" },
      {
        name: "description",
        content:
          "The intellectual sciences around Central Asian Sufism: the science of letters, and in time medicine, music and astronomy.",
      },
      { property: "og:title", content: "Sciences — Sufi Atlas" },
    ],
  }),
  component: SciencesIndex,
});

const planned = [
  ["Medicine", "Healing literature in the Sufi milieu, presented historically, never as medical advice."],
  ["Music and samāʿ", "Sound, listening and the debates around it, from Herat to Bukhara."],
  ["Astronomy and time", "Ulugh Beg's Samarkand, prayer times, calendars and the sky in Sufi writing."],
] as const;

function SciencesIndex() {
  return (
    <div>
      <PageHeader
        eyebrow="Sciences"
        title="The sciences around the path"
        intro="Central Asian Sufis lived among astronomers, physicians, musicians and philosophers. This section follows the sciences that shaped their world, beginning with the science of letters."
      />
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <Link
          to="/sciences/letters"
          className="group grid gap-6 border border-gold/30 bg-lapis-deep p-8 text-ivory transition-colors hover:bg-lapis md:grid-cols-[1fr_auto] md:items-center"
        >
          <div>
            <div className="text-[10px] uppercase tracking-[0.26em] text-gold">Now open</div>
            <h2 className="mt-2 font-serif text-4xl">The Science of Letters</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-ivory/75">
              Five foundation pages on the alphabet, abjad numbers, the history from al-Būnī to
              Timurid Herat, and the tradition's own limits, with an abjad calculator.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-serif text-5xl text-gold-soft" lang="ar">
              علم الحروف
            </span>
            <ArrowRight className="h-6 w-6 text-gold transition-transform group-hover:translate-x-1" />
          </div>
        </Link>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {planned.map(([title, body]) => (
            <Panel key={title}>
              <FieldLabel>In preparation</FieldLabel>
              <h3 className="font-serif text-2xl text-lapis-deep">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-stone">{body}</p>
            </Panel>
          ))}
        </div>
      </section>
    </div>
  );
}
