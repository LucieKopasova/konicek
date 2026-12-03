/** Pure deck logic: decisions, matches and which horses are left. No React, no DOM. */

export type Decision = "like" | "nope";

export type DeckState = {
  /** Horse id → what the user decided. */
  decisions: Record<string, Decision>;
  /** Ids of matched horses, oldest first, without duplicates. */
  matches: string[];
};

/** The minimum a horse needs for the deck logic. */
export type DeckHorse = {
  id: string;
  likesYou: boolean;
};

export type DecideResult = {
  state: DeckState;
  /**
   * True when this like is mutual, so "Je to shoda!" should pop up. Also true
   * for a horse matched in an earlier round; the match list keeps it once.
   */
  isMatch: boolean;
};

export function createDeckState(): DeckState {
  return { decisions: {}, matches: [] };
}

/**
 * Records a decision. A like for a horse with `likesYou: true` is a match.
 * Deciding again about an already decided horse changes nothing.
 */
export function decide(
  state: DeckState,
  horse: DeckHorse,
  decision: Decision,
): DecideResult {
  if (Object.hasOwn(state.decisions, horse.id)) {
    return { state, isMatch: false };
  }

  const decisions = { ...state.decisions, [horse.id]: decision };
  const isMatch = decision === "like" && horse.likesYou;
  const matches =
    isMatch && !state.matches.includes(horse.id)
      ? [...state.matches, horse.id]
      : state.matches;

  return { state: { decisions, matches }, isMatch };
}

/** Horses without a decision yet, in deck order. */
export function remainingHorses<T extends DeckHorse>(
  horses: readonly T[],
  state: DeckState,
): T[] {
  return horses.filter((horse) => !Object.hasOwn(state.decisions, horse.id));
}

/** The horse on top of the deck, or `undefined` when the stable is empty. */
export function currentHorse<T extends DeckHorse>(
  horses: readonly T[],
  state: DeckState,
): T | undefined {
  return horses.find((horse) => !Object.hasOwn(state.decisions, horse.id));
}

/** Matched horses in the order they were matched; unknown ids are skipped. */
export function matchedHorses<T extends DeckHorse>(
  horses: readonly T[],
  state: DeckState,
): T[] {
  const byId = new Map(horses.map((horse) => [horse.id, horse]));
  return state.matches.flatMap((id) => {
    const horse = byId.get(id);
    return horse ? [horse] : [];
  });
}

/** Starts the deck over. Matches are kept: love does not reset. */
export function restartDeck(state: DeckState): DeckState {
  return { decisions: {}, matches: state.matches };
}

// --- Persistence -----------------------------------------------------------

export const STORAGE_KEY = "konicek:deck:v1";

/** The part of `Storage` we use, so tests can pass a plain fake. */
export type KeyValueStorage = Pick<Storage, "getItem" | "setItem">;

export function serializeDeckState(state: DeckState): string {
  return JSON.stringify(state);
}

/**
 * Parses saved state. Anything broken or unexpected falls back to a fresh
 * deck, and invalid entries are dropped rather than trusted.
 */
export function parseDeckState(raw: string | null): DeckState {
  if (!raw) return createDeckState();

  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return createDeckState();
  }
  if (!isRecord(data)) return createDeckState();

  const decisions: Record<string, Decision> = {};
  if (isRecord(data.decisions)) {
    for (const [id, value] of Object.entries(data.decisions)) {
      if (value === "like" || value === "nope") decisions[id] = value;
    }
  }

  const matches = Array.isArray(data.matches)
    ? [
        ...new Set(
          data.matches.filter((id): id is string => typeof id === "string"),
        ),
      ]
    : [];

  return { decisions, matches };
}

/** Reads the deck from storage; a missing or throwing storage gives a fresh deck. */
export function loadDeckState(storage: KeyValueStorage | undefined): DeckState {
  try {
    return parseDeckState(storage?.getItem(STORAGE_KEY) ?? null);
  } catch {
    return createDeckState();
  }
}

/** Saves the deck; returns false when storage is missing or full. */
export function saveDeckState(
  storage: KeyValueStorage | undefined,
  state: DeckState,
): boolean {
  if (!storage) return false;
  try {
    storage.setItem(STORAGE_KEY, serializeDeckState(state));
    return true;
  } catch {
    return false;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
