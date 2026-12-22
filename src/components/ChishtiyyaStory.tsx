import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, BookOpenText, ExternalLink, MapPin, Quote, ShieldCheck } from "lucide-react";
import {
  chishtiAtAGlance,
  chishtiEvidenceKey,
  chishtiFurtherReading,
  chishtiJourney,
  chishtiPlaces,
  chishtiRoute,
  chishtiSources,
  type ChishtiChapter,
} from "../data/chishtiyya-journey";
import { Panel } from "./ui-primitives";

const chapterLabels = [
  ["chisht", "Chisht"],
  ["road-to-india", "The road to India"],
  ["delhi-shaykhs", "The Delhi shaykhs"],
  ["way", "The way"],
  ["sama", "Samāʿ"],
  ["two-ways", "Two ways"],
  ["branches", "Branches"],
  ["west", "In the West"],
] as const;

export function ChishtiyyaStory() {
  return (
    <div>
      <section className="relative isolate overflow-hidden bg-lapis-deep text-ivory">
        <div className="absolute inset-0 bg-gradient-to-br from-lapis-deep via-lapis-deep to-gold/20" />
        <div className="relative mx-auto flex min-h-[70vh] max-w-7xl items-end px-5 pb-16 pt-32 lg:px-8 lg:pb-20">
          <div className="max-w-5xl">
            <div className="text-[11px] uppercase tracking-[0.28em] text-gold">
              From Chisht to Delhi
            </div>
            <h1 className="mt-5 font-serif text-6xl leading-none md:text-8xl">Chishtiyya</h1>
            <p className="mt-6 max-w-3xl font-serif text-2xl leading-relaxed text-ivory/90 md:text-3xl">
              A Khurasani path that crossed into India and became the best-loved Sufi order of the
              subcontinent: an open kitchen, a master who kept away from the court, and the art of
              listening.
            </p>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/75 md:text-lg">
              Told from the Chishti masters' own table talk, now translated in full for the Atlas,
              with each kind of evidence marked for what it is.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#chisht"
                className="inline-flex items-center gap-2 border border-gold bg-gold px-4 py-2.5 text-sm text-lapis-deep transition-colors hover:bg-gold-soft"
              >
                Begin the story <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href="#sama"
                className="inline-flex items-center gap-2 border border-ivory/35 px-4 py-2.5 text-sm text-ivory transition-colors hover:bg-ivory/10"
              >
                Listening (samāʿ) <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-gold/25 bg-parchment">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 md:grid-cols-3 lg:grid-cols-5 lg:px-8">
          {chishtiRoute.map(([date, event, place, anchor]) => (
            <a
              key={event}
              href={"#" + anchor}
              className="min-h-28 border-b border-r border-gold/25 px-4 py-5 transition-colors hover:bg-gold/10 lg:border-b-0"
            >
              <div className="text-[10px] uppercase tracking-[0.2em] text-gold">{date}</div>
              <div className="mt-2 font-serif text-lg leading-tight text-lapis-deep">{event}</div>
              <div className="mt-1 text-xs leading-relaxed text-stone">{place}</div>
            </a>
          ))}
        </div>
      </section>

      <section className="border-b border-gold/25 bg-card">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <div className="text-[10px] uppercase tracking-[0.24em] text-gold">At a glance</div>
            <dl className="mt-5 divide-y divide-gold/20 border-y border-gold/25">
              {chishtiAtAGlance.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 py-3">
                  <dt className="text-xs uppercase tracking-[0.14em] text-gold">{k}</dt>
                  <dd className="text-sm leading-relaxed text-stone">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-gold">
              <ShieldCheck className="h-4 w-4" /> How to read this page
            </div>
            <div className="mt-5 grid gap-px border border-gold/25 bg-gold/25 md:grid-cols-2">
              {chishtiEvidenceKey.map((item) => (
                <div key={item.label} className="bg-card p-5">
                  <h2 className="font-serif text-xl text-lapis-deep">{item.label}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-stone">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <article className="min-w-0">
            {chishtiJourney.map((chapter) => (
              <ChishtiChapterView key={chapter.id} chapter={chapter} />
            ))}
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:h-fit">
            <Panel>
              <div className="text-[10px] uppercase tracking-[0.22em] text-gold">The journey</div>
              <nav className="mt-4">
                {chapterLabels.map(([id, label], index) => (
                  <a
                    key={id}
                    href={"#" + id}
                    className="flex items-center gap-3 border-b border-gold/20 py-2.5 text-sm text-lapis-deep hover:text-gold"
                  >
                    <span className="w-5 text-[10px] text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {label}
                  </a>
                ))}
              </nav>
            </Panel>
            <Panel>
              <div className="text-[10px] uppercase tracking-[0.22em] text-gold">The master</div>
              <h2 className="mt-2 font-serif text-2xl text-lapis-deep">Niẓām al-Dīn Awliyāʾ</h2>
              <p className="mt-3 text-sm leading-relaxed text-stone">
                The Chishti master of Delhi, whose recorded table talk is the founding book of the
                Persian malfūẓ.
              </p>
              <Link
                to="/masters/$slug"
                params={{ slug: "nizam-al-din-awliya" }}
                className="mt-4 inline-flex items-center gap-2 border-b border-gold/50 text-sm text-lapis-deep hover:text-gold"
              >
                Read his biography <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Panel>
          </aside>
        </div>
      </section>

      <section id="places" className="border-y border-gold/25 bg-lapis-deep text-ivory">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="text-[10px] uppercase tracking-[0.25em] text-gold">Places</div>
          <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
            From the Hari Rud to the Deccan
          </h2>
          <div className="mt-10 grid gap-px border border-gold/30 bg-gold/30 md:grid-cols-2 lg:grid-cols-4">
            {chishtiPlaces.map(([name, region, note]) => (
              <div key={name} className="bg-lapis-deep p-5">
                <MapPin className="h-4 w-4 text-gold" />
                <h3 className="mt-3 font-serif text-xl">{name}</h3>
                <div className="mt-1 text-[10px] uppercase tracking-[0.16em] text-gold">{region}</div>
                <p className="mt-2 text-sm leading-relaxed text-ivory/70">{note}</p>
              </div>
            ))}
          </div>
          <Link
            to="/map"
            className="mt-8 inline-flex items-center gap-2 border-b border-gold/50 text-sm text-ivory hover:text-gold"
          >
            Open the map <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      <section id="sources" className="bg-parchment">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-[10px] uppercase tracking-[0.25em] text-gold">Sources</div>
            <h2 className="mt-4 font-serif text-4xl text-lapis-deep">
              The Chishti library in English
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-stone">
              The Atlas has translated the core Chishti texts from the Persian originals. The
              translations are drafts under editorial review; reader's editions will follow in the
              Library.
            </p>
          </div>
          <div className="mt-10 grid gap-px border border-gold/25 bg-gold/25 md:grid-cols-2">
            {chishtiSources.map((s) => (
              <article key={s.title} className="bg-card p-6">
                <BookOpenText className="h-5 w-5 text-gold" />
                <h3 className="mt-3 font-serif text-2xl text-lapis-deep">{s.title}</h3>
                <p className="mt-1 text-sm text-lapis-deep/80">{s.author}</p>
                <p className="mt-3 text-sm leading-relaxed text-stone">{s.status}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 max-w-3xl">
            <div className="text-[10px] uppercase tracking-[0.25em] text-gold">Further reading</div>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-stone">
              {chishtiFurtherReading.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <p className="mt-8 border-t border-gold/25 pt-4 text-xs leading-relaxed text-stone">
              Research translation by the Sufi Atlas. Quotations are from our draft translations of
              the Persian originals, cited by the printed page of the edition used.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function ChishtiChapterView({ chapter }: { chapter: ChishtiChapter }) {
  return (
    <section id={chapter.id} className="scroll-mt-24 border-b border-gold/25 py-16">
      <div className="grid gap-8 md:grid-cols-[6rem_minmax(0,1fr)]">
        <div>
          <div className="font-serif text-5xl text-gold/70">{chapter.number}</div>
          <div className="mt-3 h-px w-12 bg-gold" />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] uppercase tracking-[0.2em] text-gold">
            <span>{chapter.era}</span>
            <span aria-hidden="true">·</span>
            <span>{chapter.place}</span>
            <span className="border border-gold/35 bg-gold/10 px-2 py-1 tracking-[0.12em] text-lapis-deep">
              {chapter.register}
            </span>
          </div>
          <h2 className="mt-4 max-w-4xl font-serif text-4xl leading-tight text-lapis-deep md:text-5xl">
            {chapter.title}
          </h2>
          <p className="mt-6 max-w-4xl font-serif text-2xl leading-relaxed text-lapis-deep/85">
            {chapter.opening}
          </p>
          <div className="mt-8 max-w-4xl space-y-6 text-lg leading-relaxed text-stone">
            {chapter.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {chapter.quotes && chapter.quotes.length > 0 && (
            <div className="mt-10 max-w-4xl space-y-5">
              <div className="text-[10px] uppercase tracking-[0.2em] text-gold">
                In the words of the sources
              </div>
              {chapter.quotes.map((q) => (
                <figure key={q.text} className="border-l-4 border-gold bg-card px-6 py-5">
                  <Quote className="h-4 w-4 text-gold" />
                  <blockquote className="mt-2 font-serif text-xl leading-relaxed text-lapis-deep">
                    “{q.text}”
                  </blockquote>
                  <figcaption className="mt-3 text-xs leading-relaxed text-stone">
                    {q.speaker}. <span className="italic">{q.source}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
          <div className="mt-8 max-w-4xl border-l-4 border-gold bg-parchment px-5 py-4">
            <div className="text-[10px] uppercase tracking-[0.2em] text-gold">Evidence boundary</div>
            <p className="mt-2 text-sm leading-relaxed text-stone">{chapter.boundary}</p>
          </div>
          <div className="mt-7 max-w-4xl border-l-2 border-gold/45 pl-5">
            <div className="text-[10px] uppercase tracking-[0.2em] text-gold">Sources</div>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-stone">
              {chapter.sources.map((s) => (
                <li key={s.label}>
                  {s.href ? (
                    <a
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 border-b border-gold/40 hover:text-lapis-deep"
                    >
                      {s.label}
                      {s.href.startsWith("http") && <ExternalLink className="h-3 w-3" />}
                    </a>
                  ) : (
                    s.label
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
