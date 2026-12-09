import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Languages, Layers3 } from "lucide-react";
import { Chip, PageHeader, SectionHeader } from "../components/ui-primitives";
import { atlasEditions } from "../data/editions";
import {
  getProjectBooks,
  getProjectDirections,
  translationPipeline,
  translationProjects,
} from "../data/translations";

export const Route = createFileRoute("/translations/")({
  head: () => ({
    meta: [
      { title: "Translations — Sufi Atlas" },
      {
        name: "description",
        content:
          "The Atlas's English editions of Navoi, Muhammad Parsa, Ibn Turka and Najm al-Din Kubra, and its reading program for the Nursafardiyya book archive.",
      },
      { property: "og:title", content: "Sufi Atlas Translations" },
      {
        property: "og:description",
        content:
          "A translation-ready library for Nursafardiyya books, beginning with respiration, medicine, and Zurmergan.",
      },
    ],
  }),
  component: TranslationLibraryPage,
});

function TranslationLibraryPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Translations"
        title="The masters in English"
        intro="The Atlas translates primary texts of Central Asian Sufism that have never been available in English. Every edition names its source and shows how far its review has gone."
      />

      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-16">
        <SectionHeader eyebrow="Atlas editions" title="Foundational texts" />
        <a href="/editions" className="mt-4 inline-flex items-center gap-2 border border-gold px-4 py-2 text-lapis-deep hover:bg-parchment">
          Open the Atlas Library: all nine works, with contents and samples <ArrowRight className="h-4 w-4" />
        </a>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {atlasEditions.map((edition) => (
            <article key={edition.original} className="flex flex-col border border-gold/25 bg-card p-6">
              <div className="text-[10px] uppercase tracking-[0.24em] text-gold">{edition.language}</div>
              <h2 className="mt-2 font-serif text-3xl leading-tight text-lapis-deep">{edition.title}</h2>
              <p className="font-serif text-lg italic text-stone">{edition.original}</p>
              <p className="mt-1 text-sm text-stone">{edition.author}</p>
              <dl className="mt-5 flex-1 space-y-2 text-sm text-stone">
                <div><dt className="inline text-lapis-deep">Source: </dt><dd className="inline">{edition.source}</dd></div>
                <div><dt className="inline text-lapis-deep">Extent: </dt><dd className="inline">{edition.extent}</dd></div>
                <div><dt className="inline text-lapis-deep">Review: </dt><dd className="inline">{edition.status}</dd></div>
                <div><dt className="inline text-lapis-deep">On the site: </dt><dd className="inline">{edition.use}</dd></div>
              </dl>
              {edition.href && (
                <a href={edition.href} className="mt-5 inline-flex items-center gap-2 text-sm text-lapis-deep hover:text-ruby">
                  About this edition <ArrowRight className="h-4 w-4" />
                </a>
              )}
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-stone/80">
          All are AI-assisted research translations by Munir Samarkandi and the Navoi Society,
          checked by the editor. See <a href="/about#ai" className="underline decoration-gold/50">how AI is used</a>.
        </p>
      </section>

      <section className="bg-lapis-deep py-18 text-ivory">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
            <div>
              <div className="text-[11px] uppercase tracking-[0.28em] text-gold">
                Editorial Method
              </div>
              <h2 className="mt-4 font-serif text-5xl leading-tight text-gold-soft">
                A disciplined path from source to reader
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ivory/70">
                Every public page begins with its source edition and moves through a careful
                sequence of collation, terminology, translation, and review. The aim is a readable
                English portal that remains faithful to its sources and clear about its editorial
                frame.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {translationPipeline.map((step, index) => (
                <div key={step} className="border border-gold/25 bg-ivory/[0.04] p-4">
                  <div className="text-[10px] uppercase tracking-[0.22em] text-gold">
                    Step {String(index + 1).padStart(2, "0")}
                  </div>
                  <div className="mt-2 font-serif text-2xl text-gold-soft">{step}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-20">
        <SectionHeader
          eyebrow="Nursafardiyya reading program"
          title="Nursafardiyya books in English"
          intro="English reading pages for the published Uzbek books of the Nursafardiyya school, beginning with breath, healing and martial discipline. The books themselves remain with the school."
        />
        <div className="mt-12 space-y-5">
          {translationProjects.map((project) => {
            const books = getProjectBooks(project);
            const directions = getProjectDirections(project);
            return (
              <article
                key={project.slug}
                className="grid gap-6 border border-gold/25 bg-card p-6 md:grid-cols-[1fr_280px]"
              >
                <div>
                  <div className="flex flex-wrap gap-2">
                    <Chip>{project.priority}</Chip>
                    <Chip>{project.status}</Chip>
                    <Chip>{project.focus}</Chip>
                  </div>
                  <h2 className="mt-5 font-serif text-4xl leading-tight text-lapis-deep">
                    {project.englishTitle}
                  </h2>
                  <div className="mt-2 text-sm italic text-stone/75">{project.title}</div>
                  <p className="mt-5 max-w-4xl text-lg leading-relaxed text-stone">
                    {project.rationale}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {directions.map((direction) => (
                      <Chip key={direction.id}>{direction.title}</Chip>
                    ))}
                  </div>
                </div>
                <div className="border border-gold/25 bg-parchment/45 p-5">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-gold">
                    <BookOpen className="h-3.5 w-3.5" />
                    Source editions
                  </div>
                  <div className="mt-4 space-y-2">
                    {books.map((book) => (
                      <a
                        key={book.id}
                        href={book.page}
                        target="_blank"
                        rel="noreferrer"
                        className="block border border-gold/25 px-3 py-2 text-xs leading-relaxed text-stone hover:border-gold"
                      >
                        {book.script}: {book.year}
                      </a>
                    ))}
                  </div>
                  <Link
                    to="/translations/$slug"
                    params={{ slug: project.slug }}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 bg-lapis-deep px-4 py-3 text-sm text-ivory transition-colors hover:bg-lapis"
                  >
                    Open project <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-parchment py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="border border-gold/25 bg-card p-8">
              <Languages className="h-8 w-8 text-gold" />
              <h2 className="mt-5 font-serif text-3xl text-lapis-deep">Translation principle</h2>
              <p className="mt-4 leading-relaxed text-stone">
                Translate for understanding first, polish for beauty second, and keep uncertain
                terms visible until the glossary settles.
              </p>
            </div>
            <div className="border border-gold/25 bg-card p-8">
              <Layers3 className="h-8 w-8 text-gold" />
              <h2 className="mt-5 font-serif text-3xl text-lapis-deep">Website principle</h2>
              <p className="mt-4 leading-relaxed text-stone">
                Every translation should feed a public knowledge room: breath, medicine, Zurmergan,
                Qatron directions, teachers, or source archive.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
