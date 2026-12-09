import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  getNasoyimSaint,
  nasoyimSaints,
  evidenceLabels,
  burialLabels,
  pilgrimageLabels,
  sourceKindLabels,
  lifeDates,
  type NasoyimSaint,
} from "../data/nasoyim-saints";
import { PageHeader, Ornament } from "../components/ui-primitives";

export const Route = createFileRoute("/saints/$slug")({
  loader: ({ params }) => {
    const saint = getNasoyimSaint(params.slug);
    if (!saint) throw notFound();
    return { saint };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.saint.name} — Saints of the Nasoyim` },
          { name: "description", content: loaderData.saint.portrait[0] },
          { property: "og:title", content: loaderData.saint.name },
          { property: "og:description", content: loaderData.saint.portrait[0] },
        ]
      : [{ title: "Profile not found" }, { name: "robots", content: "noindex" }],
  }),
  component: SaintPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-5 py-32 text-center">
      <h1 className="font-serif text-4xl text-lapis-deep">Profile not found</h1>
      <Link to="/saints" className="mt-6 inline-block text-gold border-b border-gold">
        Return to the Saints of the Nasoyim
      </Link>
    </div>
  ),
});

function Evidence({ status }: { status: string }) {
  return (
    <span className="inline-block border border-gold/40 px-1.5 py-0.5 text-[10px] uppercase tracking-[0.16em] text-lapis-deep align-middle">
      {evidenceLabels[status] ?? status}
    </span>
  );
}

function Refs({ refs }: { refs: string[] }) {
  if (!refs.length) return null;
  return (
    <span className="text-[11px] text-stone">
      {" "}
      [
      {refs.map((r, i) => (
        <span key={r}>
          {i > 0 && ", "}
          <a href={`#${r}`} className="hover:text-gold">
            {r.replace(/^NM-\d{3}-/, "")}
          </a>
        </span>
      ))}
      ]
    </span>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-14 scroll-mt-24">
      <h2 className="font-serif text-3xl text-lapis-deep">{title}</h2>
      <div className="mt-5 space-y-4 text-stone leading-relaxed">{children}</div>
    </section>
  );
}

function SaintPage() {
  const { saint: s } = Route.useLoaderData() as { saint: NasoyimSaint };
  const idx = nasoyimSaints.findIndex((x) => x.slug === s.slug);
  const prev = idx > 0 ? nasoyimSaints[idx - 1] : undefined;
  const next = idx < nasoyimSaints.length - 1 ? nasoyimSaints[idx + 1] : undefined;
  const b = s.burial;
  const place =
    b.site === "UNKNOWN" && b.place === "UNKNOWN"
      ? "Not known"
      : `${b.site}, ${b.place} (${b.country})`;

  return (
    <div>
      <PageHeader eyebrow={`Nasoyim entry ${s.entry}`} title={s.name} intro={s.portrait[0]} />
      <div className="mx-auto max-w-6xl px-5 lg:px-8 py-12 grid lg:grid-cols-[1fr_18rem] gap-12">
        <article className="min-w-0">
          {s.portrait.slice(1).map((p) => (
            <p key={p} className="text-stone leading-relaxed text-lg">
              {p}
            </p>
          ))}

          <Section id="navoi" title="In Navoi's remembrance">
            <blockquote className="border-l-2 border-gold pl-5 italic">{s.account}</blockquote>
            <p className="text-xs">
              Summary of the Nasoyim, {s.pages.length > 1 ? "pages" : "page"} {s.pages.join(", ")}{" "}
              of the modern Uzbek reading edition. A report of how Navoi remembers him, not proof
              that each event happened.
            </p>
          </Section>

          <Section id="life" title="Life and journey">
            {s.biography.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <h3 className="pt-4 font-serif text-xl text-lapis-deep">Short chronology</h3>
            <ul className="space-y-3">
              {s.chronology.map((c) => (
                <li key={c.date + c.event}>
                  <span className="font-semibold text-lapis-deep">{c.date}</span> — {c.event}{" "}
                  <Evidence status={c.status} />
                  <Refs refs={c.refs} />
                </li>
              ))}
            </ul>
          </Section>

          <Section id="teachings" title="Teachings and practices">
            {s.teachings.map((t) => (
              <div key={t.title}>
                <h3 className="font-serif text-xl text-lapis-deep">{t.title}</h3>
                <p className="mt-2">
                  {t.text} <Evidence status={t.status} />
                  <Refs refs={t.refs} />
                </p>
              </div>
            ))}
            <p className="text-xs">
              This is a historical and textual profile. It offers no initiation, medical treatment,
              relic claim, or spiritual direction.
            </p>
          </Section>

          <Section id="relations" title="Teachers, companions, and transmission">
            <ul className="space-y-3">
              {s.relationships.map((r) => (
                <li key={r.name}>
                  <span className="font-semibold text-lapis-deep">{r.name}</span> — {r.type}.{" "}
                  {r.note} <Evidence status={r.status} />
                  <Refs refs={r.refs} />
                </li>
              ))}
            </ul>
          </Section>

          <Section id="works" title="Works and textual legacy">
            {s.works.length > 0 && (
              <ul className="space-y-3">
                {s.works.map((w) => (
                  <li key={w.title}>
                    <span className="font-semibold italic text-lapis-deep">{w.title}</span> —{" "}
                    {w.type}; attribution: {w.attribution}. {w.note}
                    <Refs refs={w.refs} />
                  </li>
                ))}
              </ul>
            )}
            {s.worksNote && <p>{s.worksNote}</p>}
            {!s.works.length && !s.worksNote && (
              <p>No work can be responsibly attributed to him from the sources searched.</p>
            )}
          </Section>

          <Section id="burial" title="Burial and sacred geography">
            <p>
              <span className="font-semibold text-lapis-deep">
                {burialLabels[b.status] ?? b.status}.
              </span>{" "}
              {place}. {pilgrimageLabels[b.pilgrimage] ?? b.pilgrimage}.
            </p>
            {(b.notes.length > 0 || b.alternatives.length > 0) && (
              <ul className="list-disc pl-5 space-y-2">
                {b.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
                {b.alternatives.map((a) => (
                  <li key={a}>Alternative or disputed site: {a}</li>
                ))}
              </ul>
            )}
            {s.burialNote && <p>{s.burialNote}</p>}
          </Section>

          <Section id="afterlife" title="Historical afterlife">
            {s.afterlife.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Section>

          <Section id="claims" title="Claims and their evidence">
            <ul className="space-y-4">
              {s.claims.map((c) => (
                <li key={c.id} className="border-l border-gold/40 pl-4">
                  <p>
                    {c.statement} <Evidence status={c.status} />
                    <Refs refs={c.refs} />
                  </p>
                  {c.limit && <p className="mt-1 text-xs">Limit: {c.limit}</p>}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="sources" title="Sources">
            <ul className="space-y-3 text-sm">
              {s.sources.map((src) => (
                <li key={src.id} id={src.id} className="scroll-mt-24">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-gold">
                    {sourceKindLabels[src.kind] ?? src.kind}
                  </span>{" "}
                  <span className="text-stone">[{src.id.replace(/^NM-\d{3}-/, "")}]</span>{" "}
                  {src.author}, <span className="italic">{src.title}</span>, {src.locator}.
                  {src.url && (
                    <>
                      {" "}
                      <a
                        href={src.url}
                        className="text-lapis-deep border-b border-gold/50 break-all"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Link
                      </a>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="open" title="Open questions">
            <ul className="list-disc pl-5 space-y-1">
              {s.unresolved.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
          </Section>

          <Ornament className="mt-16" />
          <nav className="mt-8 flex justify-between gap-4 text-sm">
            {prev ? (
              <Link
                to="/saints/$slug"
                params={{ slug: prev.slug }}
                className="text-lapis-deep hover:text-gold"
              >
                ← {prev.name}
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                to="/saints/$slug"
                params={{ slug: next.slug }}
                className="text-lapis-deep hover:text-gold text-right"
              >
                {next.name} →
              </Link>
            )}
          </nav>
        </article>

        <aside className="lg:sticky lg:top-24 self-start border border-gold/30 bg-parchment p-6 text-sm text-stone space-y-4">
          {s.original && (
            <div className="font-serif text-2xl text-lapis-deep" dir="rtl" lang="ar">
              {s.original}
            </div>
          )}
          <div>
            <div className="text-[10px] uppercase tracking-[0.24em] text-gold">Dates</div>
            <div className="mt-1">{lifeDates(s)}</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.24em] text-gold">Also known as</div>
            <div className="mt-1">{s.variants.join(" · ")}</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.24em] text-gold">Roles</div>
            <div className="mt-1">{s.roles.join(", ")}</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.24em] text-gold">Burial</div>
            <div className="mt-1">{burialLabels[b.status] ?? b.status}</div>
          </div>
          <Link to="/saints" className="inline-block pt-2 text-lapis-deep border-b border-gold">
            All saints of the Nasoyim
          </Link>
        </aside>
      </div>
    </div>
  );
}
