import { describe, expect, it } from "vitest";
import { getUsage, usageBars } from "@/lib/utils/usage";

describe("getUsage", () => {
    it("sums segments and flags the warning band", () => {
        const usage = getUsage({
            segments: [
                { label: "a", value: 50 },
                { label: "b", value: 35 },
            ],
            max: 100,
        });
        expect(usage).toEqual({
            used: 85,
            ratio: 0.85,
            state: "warning",
            remaining: 15,
            over: 0,
        });
    });

    it("reports how far over the limit a single value is", () => {
        const usage = getUsage({ value: 120, max: 100 });
        expect(usage.state).toBe("over");
        expect(usage.over).toBe(20);
        expect(usage.remaining).toBe(0);
    });

    it("treats a zero max as an empty meter", () => {
        expect(getUsage({ value: 5, max: 0 }).ratio).toBe(0);
    });
});

describe("usageBars", () => {
    it("lays bars end to end as percentages of the scale", () => {
        expect(
            usageBars(
                [
                    { label: "a", value: 25 },
                    { label: "b", value: -5 },
                    { label: "c", value: 50 },
                ],
                100,
            ),
        ).toEqual([
            { label: "a", value: 25, i: 0, width: 25, start: 0 },
            { label: "b", value: -5, i: 1, width: 0, start: 25 },
            { label: "c", value: 50, i: 2, width: 50, start: 25 },
        ]);
    });
});
