import { ArrowLeft, ArrowRight } from "lucide-react";
import { FieldLabel, PageHeader } from "./ui-primitives";
import { libraryUi, libraryWorks, statusLabel, type LibraryWork } from "../data/atlas-library";
import { chrome, localeHref, type Locale } from "../i18n/locale";

const statusTone: Record<LibraryWork["status"], string> = {
  reviewed: "border-lapis-deep bg-lapis-deep text-ivory",
  "partly-reviewed": "border-gold bg-parchment text-lapis-deep",
  "editor-revised": "border-gold/60 text-lapis-deep",
  draft: "border-gold/40 text-stone",
};

function StatusBadge({ work, locale }: { work: LibraryWork; locale: Locale }) {
  return (
    <span className={`inline-block border px-2 py-0.5 text-[11px] uppercase tracking-[0.14em] ${statusTone[work.status]}`}>
      {statusLabel[work.status][locale]}
    </span>
  );
}

export function LibraryIndex({ locale }: { locale: Locale }) {
  const ui = libraryUi[locale];
  return (
    <div>
      <PageHeader eyebrow={ui.eyebrow} title={ui.title} intro={ui.intro} />
      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        {locale !== "en" && <p className="mb-8 text-xs text-stone">{chrome[locale].notice}</p>}
        <p className="text-sm uppercase tracking-[0.2em] text-gold">
          {libraryWorks.length} {ui.count}
        </p>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {libraryWorks.map((work) => (
            <a
              key={work.slug}
              href={localeHref(`/editions/${work.slug}`, locale)}
              className="group flex flex-col border border-gold/25 bg-card p-6 transition-colors hover:border-gold"
            >
              <div className="text-[10px] uppercase tracking-[0.24em] text-gold">
                {work.school[locale]} · {work.language[locale]}
              </div>
              <h2 className="mt-2 font-serif text-2xl leading-tight text-lapis-deep">{work.title}</h2>
              <p className="font-serif italic text-stone">{work.original}</p>
              <p className="mt-1 text-sm text-stone">
                {work.author} · {work.dates}
              </p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-stone">{work.why[locale]}</p>
              <div className="mt-5 flex flex-col items-start gap-3">
                <StatusBadge work={work} locale={locale} />
                <span className="inline-flex items-center gap-1 text-sm text-lapis-deep group-hover:text-ruby">
                  {ui.open} <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-stone/80">
          <a href="/about#qa" className="underline decoration-gold/50">
            {ui.credit}
          </a>
        </p>
      </section>
    </div>
  );
}

export function LibraryEntry({ slug, locale }: { slug: string; locale: Locale }) {
  const ui = libraryUi[locale];
  const work = libraryWorks.find((w) => w.slug === slug);
  if (!work) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24">
        <a href={localeHref("/editions", locale)} className="text-lapis-deep hover:text-ruby">
          ← {ui.back}
        </a>
      </div>
    );
  }
  return (
    <div>
      <PageHeader eyebrow={`${ui.title} · ${work.school[locale]}`} title={work.title} intro={work.original} />
      <article className="mx-auto max-w-3xl px-5 py-12 lg:px-8">
        {locale !== "en" && <p className="mb-8 text-xs text-stone">{chrome[locale].notice}</p>}
        <dl className="grid gap-x-6 gap-y-3 border-y border-gold/25 py-5 text-sm text-stone sm:grid-cols-[10rem_1fr]">
          <dt className="text-lapis-deep">{ui.author}</dt>
          <dd>
            {work.author} ({work.dates})
          </dd>
          <dt className="text-lapis-deep">{ui.language}</dt>
          <dd>{work.language[locale]}</dd>
          <dt className="text-lapis-deep">{ui.source}</dt>
          <dd>{work.source}</dd>
          <dt className="text-lapis-deep">{ui.extent}</dt>
          <dd>{work.extent}</dd>
          <dt className="text-lapis-deep">{ui.status}</dt>
          <dd>
            <StatusBadge work={work} locale={locale} />
            {work.statusNote && <span className="ml-2">{work.statusNote}</span>}
          </dd>
        </dl>

        <section className="mt-10">
          <h2 className="font-serif text-3xl text-lapis-deep">{ui.about}</h2>
          <p className="mt-3 text-lg leading-relaxed text-stone">{work.about[locale]}</p>
          <h2 className="mt-8 font-serif text-3xl text-lapis-deep">{ui.why}</h2>
          <p className="mt-3 text-lg leading-relaxed text-stone">{work.why[locale]}</p>
        </section>

        {work.mainIdeas && work.mainIdeas.length > 0 && (
          <section className="mt-10">
            <FieldLabel>{ui.mainIdeas}</FieldLabel>
            <dl className="mt-3 space-y-5" lang={locale === "en" ? undefined : "en"}>
              {work.mainIdeas.map((idea) => (
                <div key={idea.title}>
                  <dt className="font-serif text-xl text-lapis-deep">{idea.title}</dt>
                  <dd className="mt-1 leading-relaxed text-stone">{idea.body}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section className="mt-10">
          <FieldLabel>{ui.contents}</FieldLabel>
          <ol className="mt-2 list-decimal space-y-1 pl-6 text-stone">
            {work.contents.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ol>
        </section>

        {work.sample && (
          <section className="mt-10 border-l-2 border-gold bg-parchment p-6">
            <FieldLabel>{ui.sample}</FieldLabel>
            <h3 className="font-serif text-2xl text-lapis-deep">{work.sample.heading}</h3>
            <p className="text-xs text-stone">{work.sample.ref}</p>
            {work.sample.paragraphs.map((p) => (
              <p key={p.slice(0, 40)} lang="en" className="mt-4 font-serif text-lg leading-relaxed text-lapis-deep/90">
                {p}
              </p>
            ))}
            <p className="mt-4 text-xs italic text-stone">{ui.sampleNote}</p>
          </section>
        )}
        {work.sampleLink && (
          <a
            href={localeHref(work.sampleLink.href, locale)}
            className="mt-8 inline-flex items-center gap-2 border border-gold/50 px-4 py-2 text-lapis-deep hover:border-gold"
          >
            {work.sampleLink.label[locale]} <ArrowRight className="h-4 w-4" />
          </a>
        )}

        <section className="mt-10 border border-gold/40 bg-card p-6">
          <FieldLabel>{ui.access}</FieldLabel>
          <p className="mt-1 leading-relaxed text-stone">{ui.accessText}</p>
        </section>

        {work.related && (
          <ul className="mt-6 space-y-1 text-sm">
            {work.related.map((r) => (
              <li key={r.href}>
                <a href={localeHref(r.href, locale)} className="text-lapis-deep underline decoration-gold/50 hover:text-ruby">
                  {r.label[locale]}
                </a>
              </li>
            ))}
          </ul>
        )}

        <a href={localeHref("/editions", locale)} className="mt-12 inline-flex items-center gap-2 text-lapis-deep hover:text-ruby">
          <ArrowLeft className="h-4 w-4" /> {ui.back}
        </a>
      </article>
    </div>
  );
}
