import { describe, expect, it } from "vitest";
import { moneySaved, scoreRows, verdictOf } from "@/lib/drill/score-card";
import { MOCK_DRILL } from "@/lib/mocks/drill";

const score = MOCK_DRILL.score;
if (!score) throw new Error("fixture");

describe("drill score card", () => {
    it("builds one row per metric with improvement flags", () => {
        const rows = scoreRows(score);
        expect(rows.map((row) => [row.metric, row.delta, row.improved])).toEqual([
            ["firstAction", -4, true],
            ["fix", -84, true],
            ["moneyLost", -162_200_000, true],
        ]);
        expect(rows[2]?.original).toBe("₦2,146,000.00");
    });

    it("formats money saved and reads the verdict", () => {
        expect(moneySaved(score)).toBe("₦1,622,000.00");
        expect(verdictOf(score)).toBe("faster");
        expect(verdictOf(null)).toBeNull();
    });

    it("marks no change as not improved", () => {
        const same = { ...score, moneySavedMinor: 0, fixDeltaMinutes: null };
        const rows = scoreRows(same);
        expect(rows[1]?.improved).toBeNull();
        expect(rows[2]?.improved).toBeNull();
    });
});
