import { describe, expect, it } from "vitest";
import { formatDistance, formatMatchCount } from "./format";

describe("formatDistance", () => {
  it("shows metres under one kilometre", () => {
    expect(formatDistance(0.2)).toBe("200 m od tebe");
  });

  it("shows kilometres from one up", () => {
    expect(formatDistance(1)).toBe("1 km od tebe");
    expect(formatDistance(12)).toBe("12 km od tebe");
  });

  it("groups thousands the Czech way", () => {
    expect(formatDistance(1840)).toBe("1 840 km od tebe");
  });
});

describe("formatMatchCount", () => {
  it.each([
    [0, "0 shod"],
    [1, "1 shodu"],
    [2, "2 shody"],
    [4, "4 shody"],
    [5, "5 shod"],
    [7, "7 shod"],
  ])("formats %i as %s", (count, text) => {
    expect(formatMatchCount(count)).toBe(text);
  });
});
