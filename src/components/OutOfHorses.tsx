import { formatMatchCount } from "../lib/format";

type OutOfHorsesProps = {
  matchCount: number;
  onRestart: () => void;
};

export function OutOfHorses({ matchCount, onRestart }: OutOfHorsesProps) {
  return (
    <section
      aria-labelledby="out-title"
      className="flex flex-1 flex-col items-center justify-center gap-4 rounded-card bg-cream px-6 py-10 text-center shadow-card motion-safe:animate-pop-in"
    >
      <p className="text-7xl" aria-hidden="true">
        🐴💨
      </p>
      <h2
        id="out-title"
        className="font-display text-4xl leading-none text-carrot-600"
      >
        Došli koně!
      </h2>
      <p className="max-w-xs text-lg text-ink-700">
        Prošla jsi celou stáj. Víc kopyt v okolí nemáme, i houpací Hopík už
        odhoupal domů.
      </p>
      <p className="font-bold text-ink-700">
        {matchCount > 0
          ? `Odnášíš si ${formatMatchCount(matchCount)}. Slušná sklizeň! `
          : "Tentokrát bez shody. Nevěš hlavu, i kůň občas zakopne. "}
        <span aria-hidden="true">{matchCount > 0 ? "💘" : "🥕"}</span>
      </p>
      <button
        type="button"
        onClick={onRestart}
        autoFocus
        className="mt-2 flex items-center gap-2 rounded-pill border-4 border-carrot-400 bg-carrot-500 px-7 py-3 text-lg font-extrabold text-cream shadow-button transition hover:bg-carrot-600 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-carrot-400 motion-safe:active:scale-95"
      >
        <span aria-hidden="true">↺</span>
        Začít znovu
      </button>
    </section>
  );
}
