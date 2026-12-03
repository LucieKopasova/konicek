import { describe, expect, it } from "vitest";
import {
  STORAGE_KEY,
  createDeckState,
  currentHorse,
  decide,
  loadDeckState,
  matchedHorses,
  parseDeckState,
  remainingHorses,
  restartDeck,
  saveDeckState,
  serializeDeckState,
  type DeckState,
  type KeyValueStorage,
} from "./deck";

const bara = { id: "bara", likesYou: true };
const pepik = { id: "pepik", likesYou: false };
const trojan = { id: "trojan", likesYou: true };
const horses = [bara, pepik, trojan];

function fakeStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  const storage: KeyValueStorage = {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => void data.set(key, value),
  };
  return { storage, data };
}

describe("decide", () => {
  it("records a nope without a match", () => {
    const { state, isMatch } = decide(createDeckState(), bara, "nope");
    expect(isMatch).toBe(false);
    expect(state.decisions).toEqual({ bara: "nope" });
    expect(state.matches).toEqual([]);
  });

  it("makes a match when liking a horse that likes you", () => {
    const { state, isMatch } = decide(createDeckState(), bara, "like");
    expect(isMatch).toBe(true);
    expect(state.matches).toEqual(["bara"]);
  });

  it("does not match a horse that does not like you", () => {
    const { state, isMatch } = decide(createDeckState(), pepik, "like");
    expect(isMatch).toBe(false);
    expect(state.decisions).toEqual({ pepik: "like" });
    expect(state.matches).toEqual([]);
  });

  it("keeps matches in the order they happened", () => {
    let state = decide(createDeckState(), trojan, "like").state;
    state = decide(state, bara, "like").state;
    expect(state.matches).toEqual(["trojan", "bara"]);
  });

  it("ignores a second decision about the same horse", () => {
    const first = decide(createDeckState(), bara, "nope").state;
    const second = decide(first, bara, "like");
    expect(second.isMatch).toBe(false);
    expect(second.state).toBe(first);
  });

  it("does not mutate the previous state", () => {
    const before = createDeckState();
    decide(before, bara, "like");
    expect(before).toEqual({ decisions: {}, matches: [] });
  });

  // Regression: after "Začít znovu" a ♥ for an already matched horse showed
  // no "Je to shoda!" popup.
  it("reports a match again in a new round without duplicating it", () => {
    const round1 = decide(createDeckState(), bara, "like").state;
    const { state, isMatch } = decide(restartDeck(round1), bara, "like");
    expect(isMatch).toBe(true);
    expect(state.matches).toEqual(["bara"]);
  });
});

describe("remainingHorses and currentHorse", () => {
  it("starts with the whole deck and the first horse on top", () => {
    const state = createDeckState();
    expect(remainingHorses(horses, state)).toEqual(horses);
    expect(currentHorse(horses, state)).toBe(bara);
  });

  it("skips decided horses, keeping deck order", () => {
    const state = decide(createDeckState(), pepik, "nope").state;
    expect(remainingHorses(horses, state)).toEqual([bara, trojan]);
    expect(currentHorse(horses, state)).toBe(bara);
  });

  it("runs out once every horse is decided", () => {
    let state = createDeckState();
    for (const horse of horses) state = decide(state, horse, "nope").state;
    expect(remainingHorses(horses, state)).toEqual([]);
    expect(currentHorse(horses, state)).toBeUndefined();
  });

  it("ignores decisions about horses no longer in the deck", () => {
    const state: DeckState = { decisions: { ghost: "like" }, matches: [] };
    expect(remainingHorses(horses, state)).toHaveLength(3);
  });

  it("treats an id like 'toString' as a normal horse", () => {
    const odd = { id: "toString", likesYou: false };
    expect(currentHorse([odd], createDeckState())).toBe(odd);
  });
});

describe("matchedHorses", () => {
  it("returns horses in match order and skips unknown ids", () => {
    const state: DeckState = {
      decisions: {},
      matches: ["trojan", "ghost", "bara"],
    };
    expect(matchedHorses(horses, state)).toEqual([trojan, bara]);
  });
});

describe("restartDeck", () => {
  it("forgets decisions but keeps matches", () => {
    let state = decide(createDeckState(), bara, "like").state;
    state = decide(state, pepik, "nope").state;
    const restarted = restartDeck(state);
    expect(restarted.decisions).toEqual({});
    expect(restarted.matches).toEqual(["bara"]);
    expect(currentHorse(horses, restarted)).toBe(bara);
  });
});

describe("parseDeckState", () => {
  it("round-trips through serializeDeckState", () => {
    const state = decide(
      decide(createDeckState(), bara, "like").state,
      pepik,
      "nope",
    ).state;
    expect(parseDeckState(serializeDeckState(state))).toEqual(state);
  });

  it.each([null, "", "not json", "42", "[]", "null", '"text"'])(
    "falls back to a fresh deck for %j",
    (raw) => {
      expect(parseDeckState(raw)).toEqual(createDeckState());
    },
  );

  it("drops invalid decisions and matches", () => {
    const raw = JSON.stringify({
      decisions: { bara: "like", pepik: "maybe", trojan: 1 },
      matches: ["bara", 7, null, "bara", "trojan"],
    });
    expect(parseDeckState(raw)).toEqual({
      decisions: { bara: "like" },
      matches: ["bara", "trojan"],
    });
  });

  it("fills in missing fields", () => {
    expect(parseDeckState("{}")).toEqual(createDeckState());
  });
});

describe("loadDeckState and saveDeckState", () => {
  it("saves and loads back the same state", () => {
    const { storage, data } = fakeStorage();
    const state = decide(createDeckState(), trojan, "like").state;
    expect(saveDeckState(storage, state)).toBe(true);
    expect(data.has(STORAGE_KEY)).toBe(true);
    expect(loadDeckState(storage)).toEqual(state);
  });

  it("gives a fresh deck when nothing is saved", () => {
    expect(loadDeckState(fakeStorage().storage)).toEqual(createDeckState());
  });

  it("copes with missing storage", () => {
    expect(loadDeckState(undefined)).toEqual(createDeckState());
    expect(saveDeckState(undefined, createDeckState())).toBe(false);
  });

  it("copes with storage that throws (private mode, quota)", () => {
    const broken: KeyValueStorage = {
      getItem: () => {
        throw new Error("denied");
      },
      setItem: () => {
        throw new Error("quota");
      },
    };
    expect(loadDeckState(broken)).toEqual(createDeckState());
    expect(saveDeckState(broken, createDeckState())).toBe(false);
  });
});
