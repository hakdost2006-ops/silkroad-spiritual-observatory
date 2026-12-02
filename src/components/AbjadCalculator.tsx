import { useMemo, useState } from "react";
import { abjadLetters, abjadValue } from "../data/letters";

export function AbjadCalculator() {
  const [text, setText] = useState("بسم الله الرحمن الرحيم");
  const [system, setSystem] = useState<"mashriqi" | "maghribi">("mashriqi");
  const result = useMemo(() => abjadValue(text, system), [text, system]);

  return (
    <div className="border border-gold/30 bg-card p-6 md:p-8">
      <div className="text-[10px] uppercase tracking-[0.26em] text-gold">Abjad calculator</div>
      <h3 className="mt-2 font-serif text-3xl text-lapis-deep">Count the letters</h3>
      <p className="mt-3 text-sm leading-relaxed text-stone">
        Type or paste Arabic or Persian script. Short vowels and other marks are ignored; variant
        forms such as tāʾ marbūṭa and hamza seats are counted as their base letter.
      </p>
      <label className="mt-5 block text-xs uppercase tracking-[0.2em] text-stone" htmlFor="abjad-input">
        Text
      </label>
      <textarea
        id="abjad-input"
        dir="rtl"
        lang="ar"
        value={text}
        onChange={(event) => setText(event.target.value)}
        rows={2}
        className="mt-2 w-full border border-gold/30 bg-ivory p-3 font-serif text-2xl text-lapis-deep focus:border-gold focus:outline-none"
      />
      <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Reckoning">
        {(
          [
            ["mashriqi", "Eastern (Central Asia, Iran)"],
            ["maghribi", "Western (North Africa)"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={system === value}
            onClick={() => setSystem(value)}
            className={`border px-3 py-1.5 text-xs transition-colors ${system === value ? "border-lapis-deep bg-lapis-deep text-ivory" : "border-gold/40 text-stone hover:border-gold"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-6 flex items-baseline gap-3">
        <span className="font-serif text-5xl text-lapis-deep">{result.total}</span>
        <span className="text-sm text-stone">from {result.counted.length} letters</span>
      </div>
      {result.counted.length > 0 && (
        <div dir="rtl" className="mt-4 flex flex-wrap gap-1.5">
          {result.counted.map((entry, index) => (
            <span
              key={`${entry.letter}-${index}`}
              className="inline-flex flex-col items-center border border-gold/20 px-2 py-1"
            >
              <span className="font-serif text-lg text-lapis-deep">{entry.letter}</span>
              <span className="text-[10px] text-stone">{entry.value}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function AbjadTable() {
  return (
    <div className="grid grid-cols-4 gap-px border border-gold/30 bg-gold/30 sm:grid-cols-7">
      {abjadLetters.map((entry) => (
        <div key={entry.letter} className="bg-card px-2 py-3 text-center">
          <div className="font-serif text-3xl text-lapis-deep" lang="ar">
            {entry.letter}
          </div>
          <div className="mt-1 text-[11px] text-stone">{entry.name}</div>
          <div className="text-sm font-medium text-lapis-deep">{entry.value}</div>
          {entry.maghribi && (
            <div className="text-[10px] text-stone/70">West: {entry.maghribi}</div>
          )}
        </div>
      ))}
    </div>
  );
}
