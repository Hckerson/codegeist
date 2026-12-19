import { describe, expect, it } from "vitest";
import { MOCK_MATCHES } from "@/lib/mocks/incidents";
import { rankMatches } from "@/lib/panel/rank";

const [best, weak] = MOCK_MATCHES;
if (!best || !weak) throw new Error("fixture");

const withKey = (incidentKey: string, score: number, createdAt?: string) => ({
    ...best,
    score,
    antibody: {
        ...best.antibody,
        incidentKey,
        createdAt: createdAt ?? best.antibody.createdAt,
    },
});

const keys = (list: ReturnType<typeof rankMatches>) =>
    list.map((m) => `${m.antibody.incidentKey}:${m.score}`);

describe("rankMatches", () => {
    it("sorts by score, highest first", () => {
        expect(keys(rankMatches([weak, best], null))).toEqual([
            "PAY-142:0.86",
            "PAY-118:0.31",
        ]);
    });

    it("keeps one card per incident, the best scoring", () => {
        const ranked = rankMatches(
            [withKey("PAY-1", 0.4), withKey("PAY-1", 0.7), weak],
            null,
        );
        expect(keys(ranked)).toEqual(["PAY-1:0.7", "PAY-118:0.31"]);
    });

    it("drops the open issue itself", () => {
        expect(keys(rankMatches(MOCK_MATCHES, "PAY-142"))).toEqual([
            "PAY-118:0.31",
        ]);
    });

    it("breaks score ties by same component, then newest", () => {
        const other = { ...withKey("PAY-2", 0.5), sameComponent: false };
        const older = withKey("PAY-3", 0.5, "2026-01-01T00:00:00Z");
        const newer = withKey("PAY-4", 0.5, "2026-06-01T00:00:00Z");
        expect(keys(rankMatches([other, older, newer], null))).toEqual([
            "PAY-4:0.5",
            "PAY-3:0.5",
            "PAY-2:0.5",
        ]);
    });
});
