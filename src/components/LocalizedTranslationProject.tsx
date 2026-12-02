import { ArrowLeft, ExternalLink } from "lucide-react";
import { getProjectBooks, getProjectDirections, getTranslationProject } from "../data/translations";
import { chrome, localeHref, type TranslatedLocale } from "../i18n/locale";
import {
  respirationDetail,
  localizedTranslationDetails,
  type LocalizedTranslationSlug,
} from "../i18n/translation-detail";
import { translationIndexCopy } from "../i18n/translation-index";

export function LocalizedTranslationProject({
  locale,
  slug,
}: {
  locale: TranslatedLocale;
  slug: LocalizedTranslationSlug;
}) {
  const project = getTranslationProject(slug)!;
  const index = translationIndexCopy[locale];
  const text = index.projects[slug];
  const copy = { ...respirationDetail[locale], ...localizedTranslationDetails[slug][locale] };
  return (
    <div>
      <header className="border-b border-gold/30 bg-parchment">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <p className="text-sm text-gold">
            {text.priority} · {text.status}
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight text-lapis-deep md:text-5xl">
            {text.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-stone">{text.rationale}</p>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-5 py-6 lg:px-8">
        <p className="text-xs leading-relaxed text-stone">
          {chrome[locale].notice}{" "}
          <a className="underline" href={`/translations/${project.slug}`}>
            {chrome[locale].english}
          </a>
        </p>
        <a
          href={localeHref("/translations", locale)}
          className="mt-5 inline-block text-sm text-lapis-deep underline"
        >
          <ArrowLeft className="mr-2 inline h-4 w-4" aria-hidden="true" />
          {index.library}
        </a>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 lg:grid-cols-[minmax(0,1fr)_18rem] lg:px-8">
        <article className="min-w-0 divide-y divide-gold/30">
          <section className="pb-10">
            <p className="text-sm text-stone">{text.focus}</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gold">
              {getProjectDirections(project).map((direction) => (
                <li key={direction.id}>
                  {index.directions[direction.id as keyof typeof index.directions]}
                </li>
              ))}
            </ul>
            <h2 className="mt-6 font-serif text-3xl text-lapis-deep">{copy.why}</h2>
            <p className="mt-5 text-lg leading-relaxed text-stone">{text.role}</p>
          </section>
          <section className="py-10">
            <p className="text-xs text-gold">{copy.editorial}</p>
            <h2 className="mt-3 font-serif text-3xl text-lapis-deep">{copy.editorialTitle}</h2>
            <p className="mt-5 leading-relaxed text-stone">{copy.editorialIntro}</p>
            <ol className="mt-7 space-y-5">
              {copy.plan.map((step, n) => (
                <li key={step} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-4">
                  <span className="font-serif text-xl text-gold">
                    {String(n + 1).padStart(2, "0")}
                  </span>
                  <p className="leading-relaxed text-stone">{step}</p>
                </li>
              ))}
            </ol>
          </section>
          <section className="py-10">
            <p className="text-xs text-gold">{copy.modulesEyebrow}</p>
            <h2 className="mt-3 font-serif text-3xl text-lapis-deep">{copy.modulesTitle}</h2>
            <p className="mt-5 leading-relaxed text-stone">{copy.modulesIntro}</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {copy.modules.map((module) => (
                <li
                  key={module}
                  className="border-t border-gold/30 pt-3 font-serif text-xl text-lapis-deep"
                >
                  {module}
                </li>
              ))}
            </ul>
          </section>
          <section className="py-10">
            <p className="text-xs text-gold">{copy.glossaryEyebrow}</p>
            <h2 className="mt-3 font-serif text-3xl text-lapis-deep">{copy.glossaryTitle}</h2>
            <p className="mt-5 leading-relaxed text-stone">{copy.glossaryIntro}</p>
            <ul
              lang="uz"
              className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-serif text-xl text-lapis-deep"
            >
              {project.glossarySeeds.map((term) => (
                <li key={term}>{term}</li>
              ))}
            </ul>
          </section>
        </article>
        <aside className="h-fit border-t border-gold/30 pt-5 lg:sticky lg:top-24">
          <h2 className="font-serif text-2xl text-lapis-deep">{index.source}</h2>
          <p lang="uz" className="mt-4 font-serif text-xl text-lapis-deep">
            {project.title}
          </p>
          <ul className="mt-5 space-y-6">
            {getProjectBooks(project).map((book) => (
              <li key={book.id}>
                <p className="text-xs text-gold">
                  {index.scripts[book.script === "Latin Uzbek" ? "Latin" : "Cyrillic"]}
                </p>
                <p lang="uz" className="mt-2 font-serif text-xl text-lapis-deep">
                  {book.title}
                </p>
                <p className="mt-2 text-xs text-stone">
                  {book.year} · {book.size}
                </p>
                <a
                  href={book.page}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block text-sm text-lapis-deep underline"
                >
                  {copy.source} <ExternalLink className="inline h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <h2 className="mt-10 font-serif text-2xl text-lapis-deep">{copy.position}</h2>
          <ol className="mt-5 space-y-3 text-sm text-stone">
            {index.steps.map((step, n) => (
              <li key={step} className={n === 0 ? "text-lapis-deep" : ""}>
                {step}
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </div>
  );
}
