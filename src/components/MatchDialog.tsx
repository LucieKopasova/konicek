import { useEffect, useRef, useState } from "react";
import type { Horse } from "../data/horses";

type MatchDialogProps = {
  /** The matched horse; `null` keeps the dialog closed. */
  horse: Horse | null;
  onClose: () => void;
};

export function MatchDialog({ horse, onClose }: MatchDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [chatTeased, setChatTeased] = useState(false);

  // A native modal dialog gives us the focus trap, Esc and inert background.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (horse && !dialog.open) {
      setChatTeased(false);
      dialog.showModal();
    } else if (!horse && dialog.open) {
      dialog.close();
    }
  }, [horse]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="match-title"
      aria-describedby="match-description"
      onClose={onClose}
      onClick={(event) => {
        // A click on the backdrop lands on the dialog element itself.
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-card bg-cream p-0 text-ink-900 shadow-card backdrop:bg-ink-900/55 motion-safe:open:animate-pop-in"
    >
      {horse && (
        <div className="flex flex-col items-center gap-5 px-6 pt-8 pb-6 text-center">
          <h2
            id="match-title"
            className="font-display text-4xl leading-none text-blush-600"
          >
            Je to shoda! <span aria-hidden="true">💘</span>
          </h2>

          <div className="flex items-center justify-center" aria-hidden="true">
            <span className="grid size-28 place-items-center rounded-pill border-4 border-carrot-400 bg-carrot-100 font-display text-3xl text-carrot-600">
              TY
            </span>
            <span className="-ml-4 grid size-28 place-items-center overflow-hidden rounded-pill border-4 border-blush-300 bg-hay-100">
              <img
                src={horse.photo}
                alt=""
                className="size-full object-cover object-[center_60%]"
              />
            </span>
          </div>

          <p id="match-description" className="text-lg font-bold text-ink-700">
            Ty a {horse.name} se máte rádi.
          </p>

          <button
            type="button"
            onClick={() => setChatTeased(true)}
            className="w-full rounded-pill border-4 border-blush-300 bg-blush-500 px-6 py-3 text-lg font-extrabold text-cream shadow-button transition hover:bg-blush-600 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-carrot-400"
          >
            Napsat zprávu
          </button>
          <p
            role="status"
            className="-mt-2 min-h-5 text-sm font-bold text-ink-500"
          >
            {chatTeased && (
              <>
                {horse.name} si zrovna dává seno. Chat přicválá v příští verzi{" "}
                <span aria-hidden="true">🥕</span>
              </>
            )}
          </p>

          <button
            type="button"
            onClick={onClose}
            className="-mt-2 rounded-chip px-3 py-1 font-extrabold text-ink-700 underline decoration-2 underline-offset-4 hover:text-carrot-600 focus-visible:outline-4 focus-visible:outline-carrot-400"
          >
            Hledat dál
          </button>
        </div>
      )}
    </dialog>
  );
}
