import { FieldLabel, PageHeader } from "../ui-primitives";
import { RichMarkdown, markdownSections } from "../RichMarkdown";
import { LessonCheck } from "../LessonCheck";
import { nasoyimWomen, womenHubBody, womenHubMeta } from "../../data/women-hub";
import { seshanbaBody, seshanbaMeta } from "../../data/women-seshanba";
import { aghaBody, aghaMeta } from "../../data/women-agha-buzurg";
import { womenLessonBody, womenLessonChecks, womenLessonMeta } from "../../data/women-lesson";
import { academyUi } from "../../i18n/academy-ui";
import { localeHref, type Locale } from "../../i18n/locale";

function Contents({ source }: { source: string }) {
  const sections = markdownSections(source);
  return (
    <nav aria-label="Contents" className="border border-gold/30 bg-parchment p-5">
      <FieldLabel>Contents</FieldLabel>
      <ol className="mt-2 space-y-1 text-sm">
        {sections.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className="text-lapis-deep hover:text-ruby">
              {s.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function NasoyimWomenGrid() {
  const groups = [...new Set(nasoyimWomen.map((w) => w.group))];
  return (
    <div className="mt-6 space-y-8">
      {groups.map((g) => (
        <div key={g}>
          <div className="text-[11px] uppercase tracking-[0.28em] text-gold">{g}</div>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            {nasoyimWomen
              .filter((w) => w.group === g)
              .map((w) => (
                <div key={w.entry} className="border border-gold/25 bg-card p-4">
                  <div className="text-[10px] uppercase tracking-[0.24em] text-gold">Nasoyim {w.entry}</div>
                  <div className="mt-1 font-serif text-xl text-lapis-deep">{w.name}</div>
                  {w.note && <p className="mt-2 text-sm leading-relaxed text-stone">{w.note}</p>}
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function WomenHubPage() {
  const [before, after] = womenHubBody.split("{{NASOYIM_WOMEN}}");
  return (
    <div>
      <PageHeader eyebrow={womenHubMeta.eyebrow} title={womenHubMeta.title} intro={womenHubMeta.intro} />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[1fr_16rem] lg:px-8">
        <article className="min-w-0">
          <RichMarkdown source={before} />
          <NasoyimWomenGrid />
          <RichMarkdown source={after} />
        </article>
        <aside className="order-first lg:order-none">
          <div className="lg:sticky lg:top-28">
            <Contents source={womenHubBody} />
            <a href="/women/bibi-seshanba" className="mt-4 block border border-gold/40 bg-card p-4 text-sm text-lapis-deep hover:border-gold">
              <FieldLabel>Feature</FieldLabel>
              Bibi Seshanba and Mushkul Kusho →
            </a>
            <a href="/women/agha-yi-buzurg" className="mt-4 block border border-gold/40 bg-card p-4 text-sm text-lapis-deep hover:border-gold">
              <FieldLabel>Feature</FieldLabel>
              Agha-yi Buzurg, the Great Lady of Bukhara →
            </a>
            <a href="/academy/women" className="mt-4 block border border-gold/40 bg-card p-4 text-sm text-lapis-deep hover:border-gold">
              <FieldLabel>Turaniya · free lesson</FieldLabel>
              Women Who Carried the Light →
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}

export function SeshanbaPage() {
  return (
    <div>
      <PageHeader eyebrow={seshanbaMeta.eyebrow} title={seshanbaMeta.title} intro={seshanbaMeta.intro} />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[1fr_16rem] lg:px-8">
        <article className="min-w-0">
          <RichMarkdown source={seshanbaBody} />
          <a href="/women" className="mt-12 inline-block text-lapis-deep hover:text-ruby">
            ← Women of the Path
          </a>
        </article>
        <aside className="order-first lg:order-none">
          <div className="lg:sticky lg:top-28">
            <Contents source={seshanbaBody} />
          </div>
        </aside>
      </div>
    </div>
  );
}

export function AghaBuzurgPage() {
  return (
    <div>
      <PageHeader eyebrow={aghaMeta.eyebrow} title={aghaMeta.title} intro={aghaMeta.intro} />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[1fr_16rem] lg:px-8">
        <article className="min-w-0">
          <RichMarkdown source={aghaBody} />
          <a href="/women" className="mt-12 inline-block text-lapis-deep hover:text-ruby">
            ← Women of the Path
          </a>
        </article>
        <aside className="order-first lg:order-none">
          <div className="lg:sticky lg:top-28">
            <Contents source={aghaBody} />
          </div>
        </aside>
      </div>
    </div>
  );
}

const lessonNotice: Record<Locale, string | null> = {
  en: null,
  uz: "Bu dars hozircha ingliz tilida. O‘zbekcha tarjimasi tayyorlanmoqda.",
  ru: "Этот урок пока на английском языке. Русский перевод готовится.",
};

export function WomenLessonPage({ locale }: { locale: Locale }) {
  return (
    <div>
      <PageHeader
        eyebrow={`${academyUi[locale].brand} · ${womenLessonMeta.eyebrow}`}
        title={womenLessonMeta.title}
        intro={womenLessonMeta.intro}
      />
      <article className="mx-auto max-w-3xl px-5 py-12 lg:px-8">
        {lessonNotice[locale] && (
          <p className="mb-8 border border-gold/40 bg-parchment p-4 text-sm text-stone">{lessonNotice[locale]}</p>
        )}
        <Contents source={womenLessonBody} />
        <RichMarkdown source={womenLessonBody} />
        <section className="mt-16 border-t-2 border-gold pt-10">
          <h2 className="font-serif text-3xl text-lapis-deep">Lesson check</h2>
          <LessonCheck id="free/women" questions={womenLessonChecks} locale={locale} />
        </section>
        <a href={`${localeHref("/academy", locale)}#doors`} className="mt-12 inline-block text-lapis-deep hover:text-ruby">
          ← Turaniya
        </a>
      </article>
    </div>
  );
}
