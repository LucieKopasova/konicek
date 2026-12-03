import type { Ref } from "react";

type AppHeaderProps = {
  matchCount: number;
  onOpenMatches: () => void;
  /** Lets App return focus here after leaving the matches screen. */
  matchesButtonRef?: Ref<HTMLButtonElement>;
};

export function AppHeader({
  matchCount,
  onOpenMatches,
  matchesButtonRef,
}: AppHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-3 px-5 pt-4 pb-2 short:pt-3">
      <h1 className="flex items-center gap-2 font-display text-3xl leading-none text-carrot-600">
        <span aria-hidden="true">🐴</span>
        Koníček
      </h1>
      <button
        type="button"
        ref={matchesButtonRef}
        onClick={onOpenMatches}
        aria-label={`Tvoje shody (${matchCount})`}
        className="flex items-center gap-1.5 rounded-pill border-2 border-blush-300 bg-cream px-4 py-1.5 text-sm font-extrabold text-blush-600 transition hover:bg-blush-100 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-carrot-400"
      >
        <span aria-hidden="true">💘</span>
        Shody ({matchCount})
      </button>
    </header>
  );
}
