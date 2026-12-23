import type { ReactNode } from "react";

type Principle = { fa: string; translit: string; en: string };

const sayings: Principle[] = [
  { fa: "هوش در دم", translit: "Hūsh dar dam", en: "Attention to the breath" },
  { fa: "نظر بر قدم", translit: "Naẓar bar qadam", en: "Watch your step" },
  { fa: "سفر در وطن", translit: "Safar dar waṭan", en: "Journey inward" },
  { fa: "خلوت در انجمن", translit: "Khalwat dar anjuman", en: "Solitude in the gathering" },
  { fa: "یاد کرد", translit: "Yād kard", en: "Remember God" },
  { fa: "باز گشت", translit: "Bāz gasht", en: "Return to God" },
  { fa: "نگاه داشت", translit: "Nigāh dāsht", en: "Guard your attention" },
  { fa: "یاد داشت", translit: "Yād dāsht", en: "Abide in remembrance" },
];

const awarenesses: Principle[] = [
  { fa: "وقوف زمانی", translit: "Wuqūf-i zamānī", en: "Awareness of time" },
  { fa: "وقوف عددی", translit: "Wuqūf-i ʿadadī", en: "Awareness of number" },
  { fa: "وقوف قلبی", translit: "Wuqūf-i qalbī", en: "Presence of the heart" },
];

const counted = [
  { ar: "رقيب", name: "Raqīb", value: 312 },
  { ar: "باطن", name: "Bāṭin", value: 62 },
  { ar: "شهيد", name: "Shahīd", value: 319 },
  { ar: "النقشبندية", name: "al-Naqshbandiyya", value: 552 },
  { ar: "خوطير", name: "Khūṭīr", value: 825 },
];

function Script({ lang, children }: { lang: "ar" | "fa"; children: ReactNode }) {
  return (
    <span lang={lang} dir="rtl" className="whitespace-nowrap text-[1.15rem] leading-[1.9]">
      {children}
    </span>
  );
}

function PrincipleList({ items, start }: { items: Principle[]; start: number }) {
  return (
    <ol start={start} className="mt-4 grid gap-x-12 md:grid-cols-2">
      {items.map((item, index) => (
        <li
          key={item.translit}
          className="grid grid-cols-[2rem_1fr_auto] items-center gap-x-3 border-b border-ivory/15 py-3"
        >
          <span className="text-sm text-gold">{String(start + index).padStart(2, "0")}</span>
          <span>
            <span className="block font-serif text-xl leading-snug md:text-2xl">{item.en}</span>
            <span className="block text-sm text-ivory/70">{item.translit}</span>
          </span>
          <span
            lang="fa"
            dir="rtl"
            className="whitespace-nowrap text-xl leading-[1.9] text-gold-soft md:text-2xl md:leading-[1.9]"
          >
            {item.fa}
          </span>
        </li>
      ))}
    </ol>
  );
}

export function NaqshbandiyyaPrinciples() {
  return (
    <>
      <section
        id="principles"
        aria-labelledby="principles-title"
        className="bg-lapis-deep py-14 text-ivory"
      >
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <h2 id="principles-title" className="font-serif text-3xl md:text-4xl">
            The eleven principles
          </h2>
          <h3 className="mt-8 text-[11px] uppercase tracking-[0.28em] text-gold">
            The eight Khwājagān sayings
          </h3>
          <PrincipleList items={sayings} start={1} />
          <h3 className="mt-10 text-[11px] uppercase tracking-[0.28em] text-gold">
            The three Naqshbandī forms of awareness
          </h3>
          <PrincipleList items={awarenesses} start={9} />
        </div>
      </section>

      <section
        aria-labelledby="plate-title"
        className="border-b border-gold/25 bg-parchment py-12 text-stone"
      >
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <h2 id="plate-title" className="font-serif text-3xl text-lapis-deep">
            Notes on the header plate
          </h2>
          <div className="mt-6 grid gap-10 lg:grid-cols-2">
            <div>
              <p className="leading-relaxed">
                The panel holds a four-by-four number square (<em>wafq</em>) of 2,070 in the order
                given by al-Būnī. Its key is 510 and its cells run from 510 to 525. All ten lines,
                the four rows, four columns and two diagonals, add up to 2,070.
              </p>
              <table className="mt-5 w-full max-w-md text-start">
                <caption className="pb-2 text-start text-sm">
                  The words counted, by the abjad value of their letters
                </caption>
                <tbody>
                  {counted.map((word) => (
                    <tr key={word.name} className="border-b border-gold/25">
                      <th scope="row" className="py-1 text-start font-normal text-lapis-deep">
                        {word.name}
                      </th>
                      <td className="py-1 text-end">
                        <Script lang="ar">{word.ar}</Script>
                      </td>
                      <td className="w-20 py-1 text-end tabular-nums">{word.value}</td>
                    </tr>
                  ))}
                  <tr className="text-lapis-deep">
                    <th scope="row" colSpan={2} className="py-2 text-start font-semibold">
                      Total
                    </th>
                    <td className="py-2 text-end font-semibold tabular-nums">2,070</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="space-y-4 leading-relaxed">
              <p>
                The three Names are written on the panel with the article (al-Raqīb, al-Bāṭin,
                al-Shahīd) and counted without it.
              </p>
              <p>
                Shown but not counted: Allāh above the square; Mazjal{" "}
                <Script lang="ar">مزجل</Script>, a name from the Barhatiyya; and below,{" "}
                <em>dhikr khafī</em> <Script lang="ar">ذكر خفي</Script>, silent remembrance, with
                the letters Ṣād and Qāf.
              </p>
              <p>
                The saying is <em>Dast ba kār, dil ba yār</em>{" "}
                <Script lang="fa">دست به کار، دل به یار</Script>, “Hands at work, heart with the
                Friend”, attributed to Bahāʾ al-Dīn Naqshband.
              </p>
              <p>
                The earlier plate on this page carried a square of 552, which is the abjad value of{" "}
                <Script lang="ar">النقشبندية</Script> al-Naqshbandiyya itself.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
