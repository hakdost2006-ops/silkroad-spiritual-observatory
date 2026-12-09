import { createFileRoute, Link } from "@tanstack/react-router";
import { nasoyimSaints, lifeDates, burialLabels } from "../data/nasoyim-saints";
import { PageHeader } from "../components/ui-primitives";

export const Route = createFileRoute("/saints/")({
  head: () => ({
    meta: [
      { title: "Saints of the Nasoyim — Sufi Atlas" },
      {
        name: "description",
        content:
          "Evidence-labelled profiles of the friends of God remembered in Alisher Navoi's Nasoyim ul-muhabbat, from Uways al-Qarani to the circle of Dhu'l-Nun.",
      },
      { property: "og:title", content: "Saints of the Nasoyim" },
      {
        property: "og:description",
        content: "Navoi's remembrance set beside the classical sources, claim by claim.",
      },
    ],
  }),
  component: SaintsIndex,
});

function SaintsIndex() {
  return (
    <div>
      <PageHeader
        eyebrow="Nasoyim ul-muhabbat"
        title="Saints of the Nasoyim"
        intro="Alisher Navoi's Nasoyim ul-muhabbat (1495–96) remembers more than seven hundred friends of God. Each profile here sets Navoi's account beside the classical Arabic and Persian sources, and labels every claim by the strength of its evidence."
      />
      <section className="mx-auto max-w-6xl px-5 lg:px-8 pt-12">
        <div className="border border-gold/30 bg-parchment p-6 text-sm leading-relaxed text-stone">
          <p>
            <span className="font-semibold text-lapis-deep">How to read these profiles.</span>{" "}
            Navoi's stories are reported as he tells them and are not treated as events proven by
            history. Where his account and the older sources differ, both are shown. Where nothing
            is known, such as a grave or a date, the profile says so instead of filling the gap. The
            profiles describe teachings and practices; they do not teach them.
          </p>
          <p className="mt-3">
            Navoi's accounts are summarised in English from a modern Uzbek reading edition of the
            Nasoyim; collation with the Chagatai manuscripts is still in progress.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 lg:px-8 py-12 grid md:grid-cols-2 gap-6">
        {nasoyimSaints.map((s) => (
          <Link
            key={s.slug}
            to="/saints/$slug"
            params={{ slug: s.slug }}
            className="group bg-card border border-gold/25 p-6 hover:border-gold hover:shadow-lg transition-all"
          >
            <div className="text-[10px] uppercase tracking-[0.28em] text-gold">
              Nasoyim entry {s.entry}
            </div>
            <h3 className="mt-2 font-serif text-2xl text-lapis-deep">{s.name}</h3>
            {s.original && (
              <div className="mt-1 font-serif text-lg text-stone" dir="rtl" lang="ar">
                {s.original}
              </div>
            )}
            <div className="mt-3 text-xs text-stone">{lifeDates(s)}</div>
            <p className="mt-4 text-stone leading-relaxed">{s.portrait[0]}</p>
            <div className="mt-4 text-xs text-lapis-deep">{burialLabels[s.burial.status]}</div>
          </Link>
        ))}
      </section>
    </div>
  );
}
