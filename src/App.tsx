import { AnimatePresence, MotionConfig } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { AppHeader } from "./components/AppHeader";
import { DecisionButtons } from "./components/DecisionButtons";
import { MatchDialog } from "./components/MatchDialog";
import { OutOfHorses } from "./components/OutOfHorses";
import { SwipeCard } from "./components/SwipeCard";
import { horses, type Horse } from "./data/horses";
import {
  currentHorse,
  decide,
  loadDeckState,
  restartDeck,
  saveDeckState,
  type Decision,
} from "./lib/deck";

/** localStorage, or undefined where it is blocked (some private modes throw). */
function browserStorage(): Storage | undefined {
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

export default function App() {
  const [deck, setDeck] = useState(() => loadDeckState(browserStorage()));
  const [matchedHorse, setMatchedHorse] = useState<Horse | null>(null);
  // Which way the leaving card flies: 1 = right (like), -1 = left (nope).
  const [exitDirection, setExitDirection] = useState(1);

  const horse = currentHorse(horses, deck);

  useEffect(() => {
    saveDeckState(browserStorage(), deck);
  }, [deck]);

  const decideCurrent = (decision: Decision) => {
    if (!horse || matchedHorse) return;
    const result = decide(deck, horse, decision);
    setExitDirection(decision === "like" ? 1 : -1);
    setDeck(result.state);
    if (result.isMatch) setMatchedHorse(horse);
  };

  const restart = () => setDeck((state) => restartDeck(state));

  // The key listener is attached once, so it reads the latest handler via a ref.
  const decideRef = useRef(decideCurrent);
  useEffect(() => {
    decideRef.current = decideCurrent;
  });

  // Arrow keys decide too: ← nope, → like (the sketch asks for it).
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) {
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        decideRef.current("nope");
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        decideRef.current("like");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col overflow-x-clip">
        <AppHeader matchCount={deck.matches.length} />

        <main className="flex flex-1 flex-col px-4 pt-2">
          {horse ? (
            <>
              {/* Cards share one grid cell, so the leaving card flies over the next one. */}
              <div className="grid flex-1">
                <AnimatePresence custom={exitDirection} initial={false}>
                  <SwipeCard
                    key={horse.id}
                    horse={horse}
                    onDecide={decideCurrent}
                  />
                </AnimatePresence>
              </div>
              <DecisionButtons
                horseName={horse.name}
                onNope={() => decideCurrent("nope")}
                onLike={() => decideCurrent("like")}
              />
            </>
          ) : (
            <div className="flex flex-1 flex-col pb-6">
              <OutOfHorses
                matchCount={deck.matches.length}
                onRestart={restart}
              />
            </div>
          )}
        </main>

        <p className="sr-only" aria-live="polite">
          {horse
            ? `Právě koukáš na: ${horse.name}, ${horse.age}, ${horse.breed}.`
            : "Došli koně. Můžeš začít znovu."}
        </p>

        <MatchDialog
          horse={matchedHorse}
          onClose={() => setMatchedHorse(null)}
        />
      </div>
    </MotionConfig>
  );
}
