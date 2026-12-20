import { describe, expect, it } from "vitest";
import { MOCK_REPLAY } from "@/lib/mocks/replay";
import {
    initialsOf,
    rankEntries,
    responderEntries,
} from "@/lib/replay/leaderboard";

describe("rankEntries", () => {
    it("ranks highest first and shares tied ranks", () => {
        const ranked = rankEntries([
            { id: "a", name: "Ada", score: 3 },
            { id: "b", name: "Bo", score: 5 },
            { id: "c", name: "Cy", score: 3 },
            { id: "d", name: "Di", score: 1 },
        ]);
        expect(ranked.map((entry) => [entry.id, entry.rank])).toEqual([
            ["b", 1],
            ["a", 2],
            ["c", 2],
            ["d", 4],
        ]);
    });
});

describe("initialsOf", () => {
    it("takes up to two initials", () => {
        expect(initialsOf("Amaka Obi")).toBe("AO");
        expect(initialsOf("tunde")).toBe("T");
        expect(initialsOf("Zainab Yusuf Bello")).toBe("ZY");
    });
});

describe("responderEntries", () => {
    it("counts each responder's actions up to the playhead", () => {
        const meta = (at: string) => at;
        const early = responderEntries(MOCK_REPLAY, 10, "real", meta);
        const end = responderEntries(MOCK_REPLAY, 122, "real", meta);
        const score = (entries: typeof early, id: string) =>
            entries.find((entry) => entry.id === id)?.score;

        expect(score(early, "mock-tunde")).toBe(0);
        expect(score(early, "mock-amaka")).toBe(1);
        expect(score(end, "mock-tunde")).toBe(5);
        expect(end.every((entry) => entry.avatar === undefined)).toBe(true);
    });
});
