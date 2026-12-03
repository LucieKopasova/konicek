import { useEffect, useRef } from "react";
import type { Horse } from "../data/horses";

type MatchesScreenProps = {
  matches: readonly Horse[];
  onBack: () => void;
};

/** Empty dashed slots after the matches, like in the sketch: room for more love. */
const PLACEHOLDER_SLOTS = 2;

export function MatchesScreen({ matches, onBack }: MatchesScreenProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Move focus to the new screen so keyboard and screen reader users land here.
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <section
      aria-labelledby="matches-title"
      className="flex flex-1 flex-col gap-5 px-5 pt-2 pb-8 motion-safe:animate-pop-in"
    >
      <button
        type="button"
        onClick={onBack}
        aria-keyshortcuts="Escape"
        className="flex items-center gap-2 self-start rounded-pill px-2 py-1 font-extrabold text-ink-700 hover:text-carrot-600 focus-visible:outline-4 focus-visible:outline-carrot-400"
      >
        <span aria-hidden="true">←</span>
        Zpět k swipování
      </button>

      <h2
        id="matches-title"
        ref={headingRef}
        tabIndex={-1}
        className="font-display text-4xl leading-none text-ink-900 outline-none"
      >
        Tvoje shody
      </h2>

      {matches.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-card border-4 border-dashed border-hay-200 px-6 py-10 text-center">
          <p className="text-5xl" aria-hidden="true">
            🐴💔
          </p>
          <p className="text-lg font-bold text-ink-700">
            Zatím žádná shoda… Swipuj dál!
          </p>
          <p className="text-ink-500">
            Žádný strach, i ten nejlepší kůň se někdy rozjíždí pomalu.
          </p>
          <button
            type="button"
            onClick={onBack}
            className="mt-3 rounded-pill border-4 border-carrot-400 bg-carrot-500 px-6 py-2.5 font-extrabold text-cream shadow-button transition hover:bg-carrot-600 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-carrot-400"
          >
            Jdu swipovat
          </button>
        </div>
      ) : (
        <ul className="grid grid-cols-3 gap-x-3 gap-y-5">
          {matches.map((horse) => (
            <li key={horse.id} className="flex flex-col items-center gap-2">
              <span className="grid aspect-square w-full place-items-center overflow-hidden rounded-pill border-4 border-blush-300 bg-hay-100 shadow-soft">
                <img
                  src={horse.photo}
                  alt=""
                  className="size-full object-cover object-[center_60%]"
                />
              </span>
              <span className="text-center font-extrabold text-ink-900">
                {horse.name}
              </span>
            </li>
          ))}
          {Array.from({ length: PLACEHOLDER_SLOTS }, (_, i) => (
            <li
              key={`slot-${i}`}
              aria-hidden="true"
              className="flex flex-col items-center"
            >
              <span className="aspect-square w-full rounded-pill border-4 border-dashed border-hay-200" />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
