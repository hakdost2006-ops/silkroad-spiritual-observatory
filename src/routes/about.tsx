import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Ornament, Panel, FieldLabel } from "../components/ui-primitives";
import { siteConfig } from "../data/site-config";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Sufi Atlas" },
      {
        name: "description",
        content:
          "Who publishes Sufi Atlas, who edits it, how its translations are made, questions and answers, and how to send a correction.",
      },
      { property: "og:title", content: "About Sufi Atlas" },
      {
        property: "og:description",
        content: "Publisher, editors, method, questions and answers, and corrections.",
      },
    ],
  }),
  component: About,
});

const statuses = [
  [
    "Research translation",
    "Made from a named source edition and checked by the editor for sense and consistency. Readable and useful, but not yet independently reviewed.",
  ],
  [
    "Independently reviewed",
    "A second reviewer who did not produce the draft has read it against the source and the corrections have been made.",
  ],
  [
    "Specialist reviewed",
    "A scholar of the source language has reviewed the text. Few Atlas texts have reached this stage yet; we will say so on every page that has.",
  ],
] as const;

const questions: { q: string; a: string[] }[] = [
  {
    q: "Who makes Sufi Atlas?",
    a: [
      "The Atlas is edited by Munir Samarkandi with the Navoi Society. The editor is responsible for every page, translation and course, and for what is published.",
    ],
  },
  {
    q: "Do you use AI?",
    a: [
      "Yes, as a working tool. The design and development of the site are done with the help of AI, and AI is used in research: to search and compare source editions, read difficult pages, organise notes and prepare working drafts.",
      "The judgement stays human. Every translation is made from a named Persian, Arabic or Chagatai edition and checked by the editor against it, and every page says how far its review has gone. AI is never used to invent sources, quotations, dates or images of historical people.",
    ],
  },
  {
    q: "How are the translations made?",
    a: [
      "From the original text in a named printed edition or manuscript, never from another modern translation. Page numbers are given so that anyone with the original can check the reading. Where a word cannot be read securely, the text says so rather than guessing.",
    ],
  },
  {
    q: "Are the translations final?",
    a: [
      "Not yet. Each text carries one of three review stages: research translation, independently reviewed, or specialist reviewed. Few texts have reached the last stage, and the page says so when one has.",
    ],
  },
  {
    q: "Can I use the translations?",
    a: [
      "Yes, for non-commercial use with credit, under the Creative Commons BY-NC 4.0 licence. Books still in copyright are never hosted here; they are linked to their publishers.",
    ],
  },
  {
    q: "Do the courses teach spiritual practice?",
    a: [
      "They describe practices as the sources describe them and offer only gentle reflections. Practice itself, and anything like breath retention or retreat, is learned from a living teacher.",
    ],
  },
  {
    q: "I found an error. What should I do?",
    a: ["Write to the editors with the page, what should change and a source we can check. We correct openly and reply to every correction that comes with a source."],
  },
];

const evidence = [
  ["Historical record", "Supported by contemporary documents, inscriptions or securely dated sources."],
  ["Textual tradition", "Grounded in a named manuscript, print witness or received corpus."],
  ["Hagiographical memory", "Preserved by later communities as sacred history, reported as such."],
  ["Living reception", "Present-day devotion, heritage or community self-understanding."],
] as const;

function About() {
  return (
    <div>
      <PageHeader
        eyebrow="About"
        title="Who makes Sufi Atlas, and how"
        intro="Sufi Atlas is an independent, non-commercial archive of the Sufi masters, schools, texts and sacred places of Central Asia."
      />

      <section className="mx-auto max-w-3xl px-5 py-16 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2">
          <Panel>
            <FieldLabel>Publisher</FieldLabel>
            <p className="font-serif text-2xl text-lapis-deep">{siteConfig.publisher}</p>
            <p className="mt-2 text-sm leading-relaxed text-stone">
              A program of {siteConfig.publisherParent}, {siteConfig.publisherParentNote}.
            </p>
          </Panel>
          <Panel>
            <FieldLabel>Editor</FieldLabel>
            <p className="font-serif text-2xl text-lapis-deep">{siteConfig.editor}</p>
            <p className="mt-2 text-sm leading-relaxed text-stone">
              Responsible for every page and translation on the site, and for the decisions about
              what is published.
            </p>
          </Panel>
        </div>
        <p className="mt-8 text-lg leading-relaxed text-stone">
          The Atlas covers the Kubrawiyya, the Yassaviya, the Khwajagan and the Naqshbandiyya and
          their branches, the sciences that surrounded them, and living traditions in the region
          today. It is not affiliated with any Sufi order, and listing a present-day community does
          not mean the Atlas endorses its teaching.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-stone">
          Companion site:{" "}
          <a href="https://abodeofasma.com" className="text-lapis-deep underline decoration-gold/50 hover:text-ruby">
            Abode of Asma
          </a>
          , founded by the editor, offers the ninety-nine Divine Names with recitation and reflection.
          Turaniya's door of the Most Beautiful Names links to it for each Name.
        </p>
      </section>

      <section id="qa" className="scroll-mt-28 bg-parchment py-16">
        <span id="ai" className="block scroll-mt-28" aria-hidden />
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <div className="text-[11px] uppercase tracking-[0.28em] text-gold">Questions and answers</div>
          <h2 className="mt-3 font-serif text-4xl text-lapis-deep">What readers ask us</h2>
          <div className="mt-8 divide-y divide-gold/25 border-y border-gold/25">
            {questions.map(({ q, a }, index) => (
              <details key={q} className="group py-4" open={index < 2}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl text-lapis-deep">
                  {q}
                  <span className="text-gold transition-transform group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                {a.map((p) => (
                  <p key={p.slice(0, 24)} className="mt-3 leading-relaxed text-stone">
                    {p}
                  </p>
                ))}
              </details>
            ))}
          </div>
          <h3 className="mt-12 font-serif text-2xl text-lapis-deep">The three review stages</h3>
          <ol className="mt-5 space-y-4">
            {statuses.map(([title, body], index) => (
              <li key={title} className="grid grid-cols-[auto_1fr] gap-4 border border-gold/25 bg-card p-5">
                <span className="font-serif text-3xl text-gold">{index + 1}</span>
                <div>
                  <h3 className="font-serif text-xl text-lapis-deep">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-stone">{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm leading-relaxed text-stone">
            Every translation carries the credit line “{siteConfig.creditLine}”. Scholars who can
            review a chapter are warmly invited to write to us.
          </p>
        </div>
      </section>

      <section id="method" className="mx-auto max-w-3xl scroll-mt-28 px-5 py-16 lg:px-8">
        <div className="text-[11px] uppercase tracking-[0.28em] text-gold">Method</div>
        <h2 className="mt-3 font-serif text-4xl text-lapis-deep">Reverence with historical clarity</h2>
        <p className="mt-5 leading-relaxed text-stone">
          Sacred history is not discarded here, and it is not mistaken for documentary record. Each
          claim is marked with the kind of evidence behind it:
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {evidence.map(([title, body]) => (
            <Panel key={title}>
              <FieldLabel>{title}</FieldLabel>
              <p className="text-sm leading-relaxed text-stone">{body}</p>
            </Panel>
          ))}
        </div>
        <p className="mt-8 leading-relaxed text-stone">
          The Atlas and its courses describe practices as the sources describe them; practice
          itself is learned from a living teacher. Turaniya students who complete the Studies
          level may ask to continue in personal study with the editor, privately and at his
          discretion.
          Healing materials are presented as history, not medical advice. Books still in copyright
          are linked to their publishers, never hosted. The Atlas's own translations are published
          under{" "}
          <a href={siteConfig.licenceUrl} className="underline decoration-gold/50 hover:text-lapis-deep">
            {siteConfig.licence}
          </a>
          .
        </p>
      </section>

      <Ornament className="mx-auto max-w-3xl px-5 lg:px-8" />

      <section className="mx-auto grid max-w-3xl gap-10 px-5 py-16 sm:grid-cols-2 lg:px-8">
        <div id="corrections" className="scroll-mt-28">
          <FieldLabel>Corrections</FieldLabel>
          <h2 className="font-serif text-3xl text-lapis-deep">Help us get it right</h2>
          <p className="mt-3 text-sm leading-relaxed text-stone">
            Tell us the page, what should change, and a source we can check. We correct errors of
            fact openly, note significant corrections on the page, and reply to every correction
            that comes with a source.
          </p>
        </div>
        <div id="contact" className="scroll-mt-28">
          <FieldLabel>Contact</FieldLabel>
          <h2 className="font-serif text-3xl text-lapis-deep">Write to the editors</h2>
          <p className="mt-3 text-sm leading-relaxed text-stone">
            Scholars, custodians of shrines and manuscripts, practitioners and readers are welcome
            to send corrections, manuscript references, image permissions and offers to review.
          </p>
          {siteConfig.contactEmail && (
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="mt-4 inline-block font-serif text-xl text-lapis-deep underline decoration-gold/50 hover:text-ruby"
            >
              {siteConfig.contactEmail}
            </a>
          )}
        </div>
      </section>
    </div>
  );
}
