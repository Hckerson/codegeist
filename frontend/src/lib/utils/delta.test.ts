import { describe, expect, it } from "vitest";
import { getDelta } from "@/lib/utils/delta";

describe("getDelta", () => {
    it("reads a missing or non-finite change as no comparison", () => {
        expect(getDelta(null)).toEqual({ trend: "none", tone: "neutral" });
        expect(getDelta(Number.NaN)).toEqual({
            trend: "none",
            tone: "neutral",
        });
        expect(getDelta(Infinity)).toEqual({ trend: "none", tone: "neutral" });
    });

    it("treats a change that rounds to zero as flat", () => {
        expect(getDelta(0.04)).toEqual({ trend: "flat", tone: "neutral" });
        expect(getDelta(0.04, { decimals: 2 })).toEqual({
            trend: "up",
            tone: "good",
        });
    });

    it("calls a rise good and a fall bad, or the reverse when inverse", () => {
        expect(getDelta(12.4)).toEqual({ trend: "up", tone: "good" });
        expect(getDelta(-3)).toEqual({ trend: "down", tone: "bad" });
        expect(getDelta(-3, { inverse: true })).toEqual({
            trend: "down",
            tone: "good",
        });
    });
});
