import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { FieldLabel, PageHeader } from "../ui-primitives";
import {
  dailyPractice,
  fiveForms,
  fourWeeks,
  nafasExercises,
  nafasIntro,
  nafasRule,
  nafasSafety,
  nafasSources,
  schoolLabel,
  teacherOnly,
  type NafasExercise,
} from "../../data/turaniya-nafas";
import { academyUi } from "../../i18n/academy-ui";
import { chrome, localeHref, type Locale } from "../../i18n/locale";

export const nafasUi = {
  en: {
    title: "Nafas: the foundations of breath",
    eyebrow: "Free class · all doors",
    intro: "Gentle breath practice from the Yassavi and Naqshbandī schools of Central Asia, open to anyone, with no breath holds.",
    metaDescription:
      "A free class in Sufi breath practice: hūsh dar dam and twelve gentle exercises from the Yassavi (Nursafardiyya) and Naqshbandī schools of Central Asia, in English, Uzbek and Russian.",
    source: "Source",
    how: "How",
    length: "Length",
    exercises: "The twelve exercises",
    nursafardiyya: "About the Nursafardiyya system",
    pacerTitle: "Breathing pacer",
    inhale: "Breathe in",
    rest: "Rest",
    exhale: "Breathe out",
    start: "Start",
    stop: "Stop",
    back: "Back to Turaniya",
    sources: "Sources",
  },
  uz: {
    title: "Nafas: nafas amaliyoti asoslari",
    eyebrow: "Bepul dars · barcha eshiklar uchun",
    intro: "Markaziy Osiyoning yassaviya va naqshbandiya maktablaridan yumshoq nafas amaliyoti — hamma uchun ochiq, nafasni ushlab turishsiz.",
    metaDescription:
      "So‘fiy nafas amaliyoti bo‘yicha bepul dars: hush dar dam va Markaziy Osiyoning yassaviya (Nursafardiyya) va naqshbandiya maktablaridan o‘n ikki yumshoq mashq, o‘zbek, rus va ingliz tillarida.",
    source: "Manba",
    how: "Bajarilishi",
    length: "Davomiyligi",
    exercises: "O‘n ikki mashq",
    nursafardiyya: "Nursafardiyya tizimi haqida",
    pacerTitle: "Nafas sanagichi",
    inhale: "Nafas oling",
    rest: "Tin",
    exhale: "Nafas chiqaring",
    start: "Boshlash",
    stop: "To‘xtatish",
    back: "Turaniyaga qaytish",
    sources: "Manbalar",
  },
  ru: {
    title: "Нафас: основы дыхания",
    eyebrow: "Бесплатное занятие · для всех дверей",
    intro: "Мягкая дыхательная практика ясавийской и накшбандийской школ Центральной Азии — открыта каждому, без задержек дыхания.",
    metaDescription:
      "Бесплатное занятие по суфийской дыхательной практике: хуш дар дам и двенадцать мягких упражнений ясавийской (Нурсафардийя) и накшбандийской школ Центральной Азии на русском, узбекском и английском.",
    source: "Источник",
    how: "Как выполнять",
    length: "Продолжительность",
    exercises: "Двенадцать упражнений",
    nursafardiyya: "О системе Нурсафардийя",
    pacerTitle: "Задатчик ритма дыхания",
    inhale: "Вдох",
    rest: "Пауза",
    exhale: "Выдох",
    start: "Начать",
    stop: "Остановить",
    back: "Вернуться в Туранию",
    sources: "Источники",
  },
} satisfies Record<Locale, unknown>;

const presets = [
  { label: "4–1–4", inhale: 4, rest: 1, exhale: 4 },
  { label: "5–1–5", inhale: 5, rest: 1, exhale: 5 },
  { label: "7–1–7", inhale: 7, rest: 1, exhale: 7 },
];

function Pacer({ locale }: { locale: Locale }) {
  const ui = nafasUi[locale];
  const [preset, setPreset] = useState(1);
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<"inhale" | "rest" | "exhale">("inhale");
  const [count, setCount] = useState(1);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!running) return;
    const p = presets[preset];
    let ph: "inhale" | "rest" | "exhale" = "inhale";
    let c = 1;
    setPhase(ph);
    setCount(c);
    timer.current = setInterval(() => {
      const len = ph === "inhale" ? p.inhale : ph === "rest" ? p.rest : p.exhale;
      if (c < len) {
        c += 1;
      } else {
        ph = ph === "inhale" ? "rest" : ph === "rest" ? "exhale" : "inhale";
        c = 1;
      }
      setPhase(ph);
      setCount(c);
    }, 1000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [running, preset]);

  const p = presets[preset];
  const scale = !running ? 0.6 : phase === "inhale" ? 0.6 + 0.4 * (count / p.inhale) : phase === "rest" ? 1 : 1 - 0.4 * (count / p.exhale);
  const label = phase === "inhale" ? ui.inhale : phase === "rest" ? ui.rest : ui.exhale;

  return (
    <div className="mt-6 border border-gold/40 bg-parchment p-6">
      <FieldLabel>{ui.pacerTitle}</FieldLabel>
      <div className="mt-2 flex flex-wrap gap-2">
        {presets.map((pr, i) => (
          <button
            key={pr.label}
            type="button"
            onClick={() => setPreset(i)}
            className={`border px-3 py-1 text-sm ${i === preset ? "border-lapis-deep bg-lapis-deep text-ivory" : "border-gold/50 text-lapis-deep hover:border-gold"}`}
          >
            {pr.label}
          </button>
        ))}
      </div>
      <div className="flex h-48 items-center justify-center">
        <div
          className="flex h-36 w-36 items-center justify-center rounded-full border-2 border-gold bg-ivory transition-transform duration-1000 ease-linear"
          style={{ transform: `scale(${scale})` }}
          aria-live="polite"
        >
          {running && (
            <span className="text-center font-serif text-lg leading-tight text-lapis-deep">
              {label}
              <br />
              {count}
            </span>
          )}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setRunning((r) => !r)}
        className="inline-flex items-center gap-2 border border-gold/50 px-4 py-2 text-sm text-lapis-deep hover:border-gold"
      >
        {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />} {running ? ui.stop : ui.start}
      </button>
    </div>
  );
}

function FiveFormsTable({ locale }: { locale: Locale }) {
  const h = fiveForms.head;
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-gold/40 text-lapis-deep">
            <th className="py-2 pr-3">{h.form[locale]}</th>
            <th className="py-2 pr-3">{h.breath[locale]}</th>
            <th className="py-2 pr-3">{h.purpose[locale]}</th>
            <th className="py-2 pr-3">{h.when[locale]}</th>
            <th className="py-2">{h.free[locale]}</th>
          </tr>
        </thead>
        <tbody>
          {fiveForms.rows.map((r) => (
            <tr key={r.n} className={`border-b border-gold/20 align-top ${r.ok ? "text-stone" : "text-stone/60"}`}>
              <td className="py-2 pr-3 font-serif text-lapis-deep">{r.n}</td>
              <td className="py-2 pr-3">{r.breath[locale]}</td>
              <td className="py-2 pr-3">{r.purpose[locale]}</td>
              <td className="py-2 pr-3">{r.when[locale]}</td>
              <td className="py-2">{r.free[locale]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Exercise({ ex, locale }: { ex: NafasExercise; locale: Locale }) {
  const ui = nafasUi[locale];
  return (
    <section id={ex.id} className="mt-14 scroll-mt-28">
      <p className="text-xs uppercase tracking-[0.18em] text-gold">{schoolLabel[ex.school][locale]}</p>
      <h3 className="mt-1 font-serif text-3xl text-lapis-deep">{ex.title[locale]}</h3>
      <p className="mt-3 text-sm leading-relaxed text-stone">
        <span className="font-semibold text-lapis-deep">{ui.source}.</span> {ex.source[locale]}
      </p>
      {ex.how.map((p, i) => (
        <p key={i} className="mt-3 leading-relaxed text-stone">
          {i === 0 && <span className="font-semibold text-lapis-deep">{ui.how}. </span>}
          {p[locale]}
        </p>
      ))}
      {ex.steps && (
        <ol className="mt-3 list-decimal space-y-1 pl-6 text-stone">
          {ex.steps.map((s, i) => (
            <li key={i}>{s[locale]}</li>
          ))}
        </ol>
      )}
      {ex.id === "five-forms" && <FiveFormsTable locale={locale} />}
      {ex.after?.map((p, i) => (
        <p key={i} className="mt-3 leading-relaxed text-stone">
          {p[locale]}
        </p>
      ))}
      <p className="mt-3 leading-relaxed text-stone">
        <span className="font-semibold text-lapis-deep">{ui.length}.</span> {ex.length[locale]}
      </p>
      {ex.pacer && <Pacer locale={locale} />}
      {ex.school === "yasawi" && ex.id === "body-scan" && (
        <a href={localeHref("/nursafardiyya", locale)} className="mt-3 inline-block text-sm text-lapis-deep underline decoration-gold/50 hover:text-ruby">
          {ui.nursafardiyya}
        </a>
      )}
    </section>
  );
}

export function NafasPage({ locale }: { locale: Locale }) {
  const ui = nafasUi[locale];
  return (
    <div>
      <PageHeader eyebrow={`${academyUi[locale].brand} · ${ui.eyebrow}`} title={ui.title} intro={ui.intro} />
      <article className="mx-auto max-w-3xl px-5 py-12 lg:px-8">
        {locale !== "en" && <p className="mb-8 text-xs text-stone">{chrome[locale].notice}</p>}
        {nafasIntro.map((p) => (
          <p key={p.en.slice(0, 30)} className="mt-4 text-lg leading-relaxed text-stone">
            {p[locale]}
          </p>
        ))}

        <section className="mt-10 border-l-2 border-gold bg-parchment p-6">
          <h2 className="font-serif text-2xl text-lapis-deep">{nafasRule.heading[locale]}</h2>
          {nafasRule.paragraphs.map((p) => (
            <p key={p.en.slice(0, 30)} className="mt-3 leading-relaxed text-stone">
              {p[locale]}
            </p>
          ))}
          <FieldLabel>{nafasRule.beforeHeading[locale]}</FieldLabel>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-stone">
            {nafasRule.before.map((b) => (
              <li key={b.en}>{b[locale]}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-stone">
            <span className="font-semibold text-lapis-deep">{nafasSafety.heading[locale]}.</span> {nafasSafety.text[locale]}
          </p>
        </section>

        <h2 className="mt-14 font-serif text-4xl text-lapis-deep">{ui.exercises}</h2>
        <nav className="mt-4 flex flex-wrap gap-2 text-sm">
          {nafasExercises.map((ex) => (
            <a key={ex.id} href={`#${ex.id}`} className="border border-gold/30 px-3 py-1 text-lapis-deep hover:border-gold">
              {ex.title[locale].split(":")[0]}
            </a>
          ))}
        </nav>

        {nafasExercises.map((ex) => (
          <Exercise key={ex.id} ex={ex} locale={locale} />
        ))}

        <section className="mt-20 border-t-2 border-gold pt-10">
          <h2 className="font-serif text-3xl text-lapis-deep">{dailyPractice.heading[locale]}</h2>
          <ol className="mt-4 list-decimal space-y-1 pl-6 text-stone">
            {dailyPractice.steps.map((s) => (
              <li key={s.en}>{s[locale]}</li>
            ))}
          </ol>
          <p className="mt-3 text-stone">{dailyPractice.note[locale]}</p>
        </section>

        <section className="mt-14">
          <h2 className="font-serif text-3xl text-lapis-deep">{fourWeeks.heading[locale]}</h2>
          <ul className="mt-4 space-y-2 text-stone">
            {fourWeeks.rows.map((r, i) => (
              <li key={r.en} className="flex gap-3">
                <span className="min-w-20 font-serif text-lapis-deep">
                  {fourWeeks.week[locale]} {i + 1}
                </span>
                <span>{r[locale]}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-stone">{fourWeeks.after[locale]}</p>
        </section>

        <section className="mt-14 border-t border-gold/30 pt-8">
          <h2 className="font-serif text-3xl text-lapis-deep">{teacherOnly.heading[locale]}</h2>
          <p className="mt-3 text-stone">{teacherOnly.intro[locale]}</p>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-stone">
            {teacherOnly.items.map((t) => (
              <li key={t.en}>{t[locale]}</li>
            ))}
          </ul>
        </section>

        <section className="mt-14 border-t border-gold/30 pt-8">
          <FieldLabel>{ui.sources}</FieldLabel>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-stone">
            {nafasSources.map((s) => (
              <li key={s.en}>{s[locale]}</li>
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
