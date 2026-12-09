import { useEffect, useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import type { CheckQuestion } from "../data/turaniya-lessons";
import { academyUi } from "../i18n/academy-ui";
import type { Locale } from "../i18n/locale";

const STORAGE_KEY = "turaniya-progress";

export function readProgress(): Record<string, boolean> {
  try {
    if (typeof window === "undefined") return {};
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}");
  } catch {
    return {};
  }
}

function markComplete(id: string) {
  try {
    const progress = readProgress();
    progress[id] = true;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Progress is a convenience; ignore storage errors.
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<Record<string, boolean>>({});
  useEffect(() => setProgress(readProgress()), []);
  return progress;
}

export function LessonCheck({
  id,
  questions,
  locale = "en",
}: {
  id: string;
  questions: CheckQuestion[];
  locale?: Locale;
}) {
  const ui = academyUi[locale];
  const [chosen, setChosen] = useState<(number | null)[]>(questions.map(() => null));
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDone(Boolean(readProgress()[id]));
  }, [id]);

  const allCorrect = chosen.every((choice, i) => choice === questions[i].answer);

  useEffect(() => {
    if (allCorrect && !done) {
      markComplete(id);
      setDone(true);
    }
  }, [allCorrect, done, id]);

  return (
    <div className="space-y-8">
      {questions.map((question, qi) => {
        const choice = chosen[qi];
        const answered = choice !== null;
        const correct = choice === question.answer;
        return (
          <fieldset key={question.prompt} className="border border-gold/25 bg-card p-5">
            <legend className="px-1 font-serif text-xl text-lapis-deep">
              {qi + 1}. {question.prompt}
            </legend>
            <div className="mt-3 space-y-2">
              {question.options.map((option, oi) => {
                const selected = choice === oi;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() =>
                      setChosen((prev) => prev.map((value, i) => (i === qi ? oi : value)))
                    }
                    className={`block w-full border px-4 py-2 text-left text-sm transition-colors ${
                      selected
                        ? correct
                          ? "border-lapis-deep bg-lapis-deep text-ivory"
                          : "border-ruby bg-ruby/10 text-lapis-deep"
                        : "border-gold/30 text-stone hover:border-gold"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
            {answered && (
              <p className="mt-3 flex gap-2 text-sm leading-relaxed text-stone">
                {correct ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lapis-deep" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-ruby" />
                )}
                <span>{correct ? question.explanation : ui.notQuite}</span>
              </p>
            )}
          </fieldset>
        );
      })}
      <div
        className={`border-l-2 pl-4 text-sm ${done ? "border-lapis-deep text-lapis-deep" : "border-gold/50 text-stone"}`}
      >
        {done
          ? ui.lessonComplete
          : ui.answerAll}
      </div>
    </div>
  );
}
