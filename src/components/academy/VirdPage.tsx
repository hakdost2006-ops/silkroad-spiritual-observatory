import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import { FieldLabel, PageHeader } from "../ui-primitives";
import { naqshbandiIntro, naqshbandiWird, virdCounsel, virdRoots, virdSections, type VirdLine } from "../../data/turaniya-vird";
import { academyUi } from "../../i18n/academy-ui";
import { chrome, localeHref, type Locale } from "../../i18n/locale";

export const virdUi = {
  en: {
    title: "The Turaniya Vird",
    eyebrow: "Free companion class · all doors",
    intro:
      "The daily litany of the school, given in full: Qurʾanic recitations, blessings on the Prophet, supplications, the remembrance of the masters and the counted dhikr.",
    metaDescription:
      "The daily vird of the Turaniya school in full: Qurʾanic recitations, salawat, supplications, the masters of the chain and the counted dhikr, with Arabic, transliteration and meaning.",
    whatTitle: "What a vird is",
    what: [
      "A vird (Arabic wird, plural awrād) is a set daily portion of remembrance. Every Sufi house of Central Asia kept one, and students recited it morning and evening as a thread that ties the day to God.",
      "This vird is optional. It is offered to anyone who wants to deepen their devotion, whether or not they ever meet the Sheikh. Those who go on to personal study will find it the natural ground for what the teacher gives in person.",
      "It honours the masters to whom the school owes its way: Khwaja Ahmad Yassavi, Khwaja Baha al-Din Naqshband and Khwaja ʿUbaydullah Ahrar.",
    ],
    howTitle: "How to recite",
    counselTitle: "Counsel",
    times: "times",
    once: "once",
    tap: "Tap to count",
    reset: "Reset",
    done: "Complete",
    meaning: "Meaning",
    masterPage: "About this master",
    sharedLabel: "Shared with the Rifāʿī vird",
    back: "Back to Turaniya",
  },
  uz: {
    title: "Turaniya virdi",
    eyebrow: "Bepul hamroh dars · barcha eshiklar uchun",
    intro:
      "Maktabning kundalik virdi to‘liq holda: Qur’on tilovatlari, Payg‘ambarga salovotlar, duolar, ustozlar xotirasi va sanoqli zikr.",
    metaDescription:
      "Turaniya maktabining kundalik virdi to‘liq: Qur’on tilovatlari, salovot, duolar, silsila ustozlari va sanoqli zikr — arabcha matn, transliteratsiya va ma’nosi bilan.",
    whatTitle: "Vird nima",
    what: [
      "Vird (arabcha wird, ko‘pligi avrod) — kundalik zikrning belgilangan ulushi. Markaziy Osiyoning har bir so‘fiy xonadoni o‘z virdini tutgan va muridlar uni ertayu kech, kunni Allohga bog‘laydigan ip sifatida o‘qigan.",
      "Bu vird ixtiyoriy. U ibodatini chuqurlashtirmoqchi bo‘lgan har kimga, Shayx bilan uchrashadimi-yo‘qmi, taklif etiladi. Shaxsiy tahsilga o‘tganlar uni ustoz yuzma-yuz beradigan narsaning tabiiy zamini deb topadi.",
      "U maktab yo‘li uchun qarzdor bo‘lgan ustozlarni ulug‘laydi: Xoja Ahmad Yassaviy, Xoja Bahouddin Naqshband va Xoja Ubaydulloh Ahror.",
    ],
    howTitle: "Qanday o‘qish kerak",
    counselTitle: "Yakuniy tavsiyalar",
    times: "marta",
    once: "bir marta",
    tap: "Sanash uchun bosing",
    reset: "Qaytadan",
    done: "Tugadi",
    meaning: "Ma’nosi",
    masterPage: "Bu ustoz haqida",
    sharedLabel: "Rifoiya virdi bilan umumiy qismlar",
    back: "Turaniyaga qaytish",
  },
  ru: {
    title: "Вирд Турании",
    eyebrow: "Бесплатное сопутствующее занятие · для всех дверей",
    intro:
      "Ежедневный вирд школы полностью: чтения из Корана, благословения Пророку, мольбы, поминание мастеров и зикр со счётом.",
    metaDescription:
      "Ежедневный вирд школы Турания полностью: чтения из Корана, салават, мольбы, мастера цепи и зикр со счётом — с арабским текстом, транслитерацией и смыслом.",
    whatTitle: "Что такое вирд",
    what: [
      "Вирд (арабское вирд, мн. ч. аурад) — установленная ежедневная доля поминания. Каждый суфийский дом Центральной Азии хранил свой вирд, и ученики читали его утром и вечером как нить, связывающую день с Богом.",
      "Этот вирд необязателен. Он предлагается каждому, кто хочет углубить своё поклонение, независимо от того, встретится ли он когда-нибудь с Шейхом. Те, кто перейдёт к личным занятиям, найдут в нём естественную основу для того, что учитель даёт лично.",
      "Он чтит мастеров, которым школа обязана своим путём: Ходжу Ахмада Ясави, Ходжу Баха ад-Дина Накшбанда и Ходжу Убайдуллаха Ахрара.",
    ],
    howTitle: "Как читать",
    counselTitle: "Наставления",
    times: "раз",
    once: "один раз",
    tap: "Нажмите для счёта",
    reset: "Сбросить",
    done: "Завершено",
    meaning: "Смысл",
    masterPage: "Об этом мастере",
    sharedLabel: "Общее с рифаитским вирдом",
    back: "Вернуться в Туранию",
  },
} satisfies Record<Locale, unknown>;

function Counter({ id, target, locale }: { id: string; target: number; locale: Locale }) {
  const ui = virdUi[locale];
  const key = `turaniya-vird/${id}`;
  const [n, setN] = useState(0);
  useEffect(() => {
    try {
      setN(Number(window.sessionStorage.getItem(key) ?? 0));
    } catch {
      // counting still works without storage
    }
  }, [key]);
  const set = (value: number) => {
    setN(value);
    try {
      window.sessionStorage.setItem(key, String(value));
    } catch {
      // ignore
    }
  };
  const complete = n >= target;
  return (
    <div className="mt-3 flex items-center gap-3">
      <button
        type="button"
        onClick={() => set(Math.min(n + 1, target))}
        className={`min-w-40 border px-4 py-2 text-sm transition-colors ${complete ? "border-lapis-deep bg-lapis-deep text-ivory" : "border-gold/50 text-lapis-deep hover:border-gold"}`}
        aria-label={`${ui.tap}: ${n} / ${target}`}
      >
        {complete ? `${ui.done} · ${target}` : `${n} / ${target} · ${ui.tap}`}
      </button>
      {n > 0 && (
        <button type="button" onClick={() => set(0)} className="inline-flex items-center gap-1 text-xs text-stone hover:text-ruby">
          <RotateCcw className="h-3.5 w-3.5" /> {ui.reset}
        </button>
      )}
    </div>
  );
}

function Line({ line, id, locale }: { line: VirdLine; id: string; locale: Locale }) {
  const ui = virdUi[locale];
  if (line.tr === "…" && !line.ar) return <p className="py-2 text-center text-gold">…</p>;
  return (
    <div className="border-b border-gold/20 py-5 last:border-b-0">
      {line.ar && (
        <p lang="ar" dir="rtl" className="font-serif text-2xl leading-[2.2] text-lapis-deep">
          {line.ar}
        </p>
      )}
      {line.tr && <p className="mt-2 italic leading-relaxed text-lapis-deep/90">{line.tr}</p>}
      {line.mean && <p className="mt-2 text-sm leading-relaxed text-stone">{line.mean[locale]}</p>}
      {line.count && line.count > 1 ? (
        <>
          <p className="mt-2 text-xs uppercase tracking-[0.18em] text-gold">
            × {line.count} {ui.times}
          </p>
          <Counter id={id} target={line.count} locale={locale} />
        </>
      ) : null}
    </div>
  );
}

export function VirdPage({ locale }: { locale: Locale }) {
  const ui = virdUi[locale];
  return (
    <div>
      <PageHeader eyebrow={`${academyUi[locale].brand} · ${ui.eyebrow}`} title={ui.title} intro={ui.intro} />
      <article className="mx-auto max-w-3xl px-5 py-12 lg:px-8">
        {locale !== "en" && <p className="mb-8 text-xs text-stone">{chrome[locale].notice}</p>}
        <section>
          <h2 className="font-serif text-3xl text-lapis-deep">{ui.whatTitle}</h2>
          {ui.what.map((p) => (
            <p key={p.slice(0, 30)} className="mt-4 text-lg leading-relaxed text-stone">
              {p}
            </p>
          ))}
        </section>

        <section className="mt-10 border-l-2 border-gold bg-parchment p-6">
          <h2 className="font-serif text-2xl text-lapis-deep">{virdRoots.heading[locale]}</h2>
          {virdRoots.paragraphs.map((p) => (
            <p key={p.en.slice(0, 30)} className="mt-3 leading-relaxed text-stone">
              {p[locale]}
            </p>
          ))}
          <FieldLabel>{ui.sharedLabel}</FieldLabel>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-stone">
            {virdRoots.shared.map((item) => (
              <li key={item.en}>{item[locale]}</li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-stone">{virdRoots.source[locale]}</p>
        </section>

        <nav className="mt-10 flex flex-wrap gap-2 text-sm">
          {virdSections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="border border-gold/30 px-3 py-1 text-lapis-deep hover:border-gold">
              {s.title[locale].replace(/^\d+\.\s*/, "")}
            </a>
          ))}
          <a href="#naqshbandi" className="border border-gold px-3 py-1 text-lapis-deep hover:bg-parchment">
            {naqshbandiIntro.heading[locale].split(": ")[1] ?? naqshbandiIntro.heading[locale]}
          </a>
        </nav>

        {virdSections.map((section) => (
          <section key={section.id} id={section.id} className="mt-14 scroll-mt-28">
            <h2 className="font-serif text-3xl text-lapis-deep">{section.title[locale]}</h2>
            {section.intro && <p className="mt-3 text-stone">{section.intro[locale]}</p>}
            <div className="mt-4 border-y border-gold/25">
              {section.lines.map((line, i) => (
                <Line key={`${section.id}-${i}`} id={`${section.id}-${i}`} line={line} locale={locale} />
              ))}
              {section.masters && (
                <ul className="space-y-3 py-5">
                  {section.masters.map((m) => (
                    <li key={m.slug} className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-serif text-xl text-lapis-deep">{m.name[locale]}</span>
                      <a href={localeHref(`/masters/${m.slug}`, locale)} className="text-xs text-stone underline decoration-gold/50 hover:text-ruby">
                        {ui.masterPage}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {section.note && <p className="mt-3 text-sm italic text-stone">{section.note[locale]}</p>}
          </section>
        ))}

        <section id="naqshbandi" className="mt-20 scroll-mt-28 border-t-2 border-gold pt-10">
          <h2 className="font-serif text-4xl text-lapis-deep">{naqshbandiIntro.heading[locale]}</h2>
          {naqshbandiIntro.paragraphs.map((p) => (
            <p key={p.en.slice(0, 30)} className="mt-4 leading-relaxed text-stone">
              {p[locale]}
            </p>
          ))}
          <div className="mt-6 border-y border-gold/25">
            {naqshbandiWird.map((line, i) => (
              <Line key={`naqsh-${i}`} id={`naqsh-${i}`} line={line} locale={locale} />
            ))}
          </div>
          <p className="mt-3 text-xs text-stone">{naqshbandiIntro.source[locale]}</p>
        </section>

        <section className="mt-14 border-t border-gold/30 pt-8">
          <FieldLabel>{ui.counselTitle}</FieldLabel>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-stone">
            {virdCounsel.map((c) => (
              <li key={c.en}>{c[locale]}</li>
            ))}
          </ul>
          <a href={`${localeHref("/academy", locale)}#doors`} className="mt-8 inline-block text-lapis-deep hover:text-ruby">
            ← {ui.back}
          </a>
        </section>
      </article>
    </div>
  );
}
