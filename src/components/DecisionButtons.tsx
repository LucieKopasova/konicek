import type { Ref } from "react";

type DecisionButtonsProps = {
  horseName: string;
  onNope: () => void;
  onLike: () => void;
  /** Lets App move focus to ♥ after the deck restarts. */
  likeButtonRef?: Ref<HTMLButtonElement>;
};

const base =
  "grid size-22 place-items-center rounded-pill border-4 bg-cream text-4xl shadow-button transition short:size-16 short:text-3xl " +
  "motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0.5 motion-safe:active:scale-95 " +
  "focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-carrot-400";

export function DecisionButtons({
  horseName,
  onNope,
  onLike,
  likeButtonRef,
}: DecisionButtonsProps) {
  return (
    <div className="grid grid-cols-2 place-items-center pt-5 pb-6 short:pt-3 short:pb-4">
      <button
        type="button"
        onClick={onNope}
        aria-label={`Ne, díky. ${horseName} odcválá dál.`}
        aria-keyshortcuts="ArrowLeft"
        className={`${base} border-carrot-400 text-carrot-500 hover:bg-carrot-100`}
      >
        <span aria-hidden="true">✕</span>
      </button>
      <button
        type="button"
        ref={likeButtonRef}
        onClick={onLike}
        aria-label={`Líbí se mi ${horseName}`}
        aria-keyshortcuts="ArrowRight"
        className={`${base} border-blush-300 text-blush-500 hover:bg-blush-100`}
      >
        <span aria-hidden="true">♥</span>
      </button>
    </div>
  );
}
