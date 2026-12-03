import { describe, expect, it } from "vitest";
import raw from "../../podklady/kone.json";
import { horses } from "./horses";

// Paths like "/public/kone/bara.svg" of every image that exists on disk.
const photoFiles = new Set(Object.keys(import.meta.glob("/public/kone/*.svg")));

describe("horses", () => {
  it("starts with the source data from podklady/kone.json", () => {
    // New horses (the novy-kun skill) are appended after the originals.
    expect(horses.slice(0, raw.length)).toEqual(raw);
  });

  it("has unique ids", () => {
    const ids = horses.map((h) => h.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(horses.map((h) => [h.id, h]))(
    "%s has a short bio, three interests and a photo",
    (_id, horse) => {
      expect([...horse.bio].length).toBeLessThanOrEqual(90);
      expect(horse.interests).toHaveLength(3);
      expect(horse.photo).toBe(`kone/${horse.id}.svg`);
      expect(photoFiles.has(`/public/${horse.photo}`)).toBe(true);
    },
  );
});
