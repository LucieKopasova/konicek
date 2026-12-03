import { AnimatePresence, MotionConfig } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { AppHeader } from "./components/AppHeader";
import { DecisionButtons } from "./components/DecisionButtons";
import { MatchDialog } from "./components/MatchDialog";
import { MatchesScreen } from "./components/MatchesScreen";
import { OutOfHorses } from "./components/OutOfHorses";
import { SwipeCard } from "./components/SwipeCard";
import { horses, type Horse } from "./data/horses";
import {
  currentHorse,
  decide,
  loadDeckState,
  matchedHorses,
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

type View = "swipe" | "matches";

export default function App() {
  const [deck, setDeck] = useState(() => loadDeckState(browserStorage()));
  const [matchedHorse, setMatchedHorse] = useState<Horse | null>(null);
  // Which way the leaving card flies: 1 = right (like), -1 = left (nope).
  const [exitDirection, setExitDirection] = useState(1);
  const [view, setView] = useState<View>("swipe");
  const matchesButtonRef = useRef<HTMLButtonElement>(null);
  const likeButtonRef = useRef<HTMLButtonElement>(null);
  const focusLikeAfterRestart = useRef(false);

  const horse = currentHorse(horses, deck);

  useEffect(() => {
    saveDeckState(browserStorage(), deck);
  }, [deck]);

  const decideCurrent = (decision: Decision) => {
    if (!horse || matchedHorse || view !== "swipe") return;
    const result = decide(deck, horse, decision);
    setExitDirection(decision === "like" ? 1 : -1);
    setDeck(result.state);
    if (result.isMatch) setMatchedHorse(horse);
  };

  const restart = () => {
    // The restart button disappears with the screen; keep keyboard focus on the deck.
    focusLikeAfterRestart.current = true;
    setDeck((state) => restartDeck(state));
  };

  useEffect(() => {
    if (horse && focusLikeAfterRestart.current) {
      focusLikeAfterRestart.current = false;
      likeButtonRef.current?.focus();
    }
  }, [horse]);

  // After the match dialog closes, send focus back to the deck. This runs after
  // MatchDialog's own effect closed the <dialog>, which would otherwise restore
  // focus to <body> when the dialog opened after a drag or an arrow key.
  const dialogWasOpen = useRef(false);
  useEffect(() => {
    if (matchedHorse) {
      dialogWasOpen.current = true;
    } else if (dialogWasOpen.current) {
      dialogWasOpen.current = false;
      likeButtonRef.current?.focus();
    }
  }, [matchedHorse]);

  const openMatches = () => setView("matches");
  const backToSwiping = () => {
    setView("swipe");
    // The header button stays mounted, so focus returns to where it came from.
    matchesButtonRef.current?.focus();
  };

  // The key listener is attached once, so it reads the latest values via refs.
  const latest = useRef({ decideCurrent, backToSwiping, view });
  useEffect(() => {
    latest.current = { decideCurrent, backToSwiping, view };
  });

  // Arrow keys decide too: ← nope, → like. Esc leaves the matches screen.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) {
        return;
      }
      if (latest.current.view === "matches") {
        if (event.key === "Escape") latest.current.backToSwiping();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        latest.current.decideCurrent("nope");
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        latest.current.decideCurrent("like");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  let announcement: string;
  if (matchedHorse) {
    // The modal dialog announces itself; the page behind it is inert.
    announcement = "";
  } else if (view === "matches") {
    announcement = `Tvoje shody: ${deck.matches.length}.`;
  } else if (horse) {
    announcement = `Právě koukáš na: ${horse.name}, ${horse.age}, ${horse.breed}.`;
  } else {
    announcement = "Došli koně. Můžeš začít znovu.";
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col overflow-x-clip">
        <AppHeader
          matchCount={deck.matches.length}
          onOpenMatches={openMatches}
          matchesButtonRef={matchesButtonRef}
        />

        {view === "matches" ? (
          <main className="flex flex-1 flex-col">
            <MatchesScreen
              matches={matchedHorses(horses, deck)}
              onBack={backToSwiping}
            />
          </main>
        ) : (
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
                  likeButtonRef={likeButtonRef}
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
        )}

        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>

        <MatchDialog
          horse={matchedHorse}
          onClose={() => setMatchedHorse(null)}
        />
      </div>
    </MotionConfig>
  );
}
