import { describe, expect, it } from "vitest";
import {
    DRILL_FIRST_DELAY_SECONDS,
    DRILL_MAX_TOTAL_SECONDS,
    DRILL_MIN_GAP_SECONDS,
    STAGING_MAX_DELAY_SECONDS,
    STAGING_MAX_TOTAL_SECONDS,
    STAGING_MIN_TOTAL_SECONDS,
} from "../constants";
import { parseAmounts } from "../money";
import { signalsIn } from "../text";
import { STAGE_SCENARIO } from "./scenarios";
import {
    delayFor,
    drillOffsets,
    finishesAt,
    isDue,
    isPaced,
    stepKey,
    stepLabel,
} from "./schedule";
import { SEED_INCIDENTS } from "./seed-data";

const start = "2026-12-20T10:00:00.000Z";
const at = (seconds: number): number => Date.parse(start) + seconds * 1000;

describe("stage scenario timing", () => {
    it("runs 20 to 40 minutes with strictly increasing steps", () => {
        expect(
            isPaced(
                STAGE_SCENARIO.steps,
                STAGING_MIN_TOTAL_SECONDS,
                STAGING_MAX_TOTAL_SECONDS,
            ),
        ).toBe(true);
    });

    it("involves several actors and ends resolved", () => {
        const actors = new Set(STAGE_SCENARIO.steps.map((step) => step.actor));
        expect(actors.size).toBeGreaterThan(1);
        expect(STAGE_SCENARIO.steps.at(-1)?.action).toEqual({
            kind: "transition",
            category: "done",
        });
    });

    it("reports the finish time of the last step", () => {
        expect(finishesAt(start, STAGE_SCENARIO.steps)).toBe(
            "2026-12-20T10:30:00.000Z",
        );
    });

    it("rejects unordered or too short scenarios", () => {
        const steps = [{ atSeconds: 60 }, { atSeconds: 30 }];
        expect(isPaced(steps, 0, 100)).toBe(false);
        expect(isPaced([{ atSeconds: 60 }], 120, 600)).toBe(false);
    });
});

describe("delays and lag", () => {
    it("caps each hop at the queue maximum", () => {
        expect(delayFor(start, 1800, at(0))).toBe(STAGING_MAX_DELAY_SECONDS);
    });

    it("absorbs queue lag by targeting absolute times", () => {
        expect(delayFor(start, 600, at(400))).toBe(200);
        expect(delayFor(start, 600, at(670))).toBe(0);
    });

    it("treats a step as due within the early tolerance", () => {
        expect(isDue(start, 900, at(890))).toBe(true);
        expect(isDue(start, 1800, at(900))).toBe(false);
    });
});

describe("idempotency keys", () => {
    it("is stable per run and step", () => {
        expect(stepKey("run-1", 3)).toBe(stepKey("run-1", 3));
        expect(stepKey("run-1", 3)).not.toBe(stepKey("run-1", 4));
        expect(stepLabel("run-1", 3)).not.toMatch(/\s/);
    });
});

describe("drill pacing", () => {
    const created = "2026-12-01T09:00:00.000Z";
    const after = (seconds: number): string =>
        new Date(Date.parse(created) + seconds * 1000).toISOString();

    it("keeps the original pacing when it is already spread out", () => {
        expect(drillOffsets(created, [after(120), after(600)])).toEqual([
            120, 600,
        ]);
    });

    it("spreads tickets created at the same moment", () => {
        expect(drillOffsets(created, [after(1), after(1), after(2)])).toEqual([
            DRILL_FIRST_DELAY_SECONDS,
            DRILL_FIRST_DELAY_SECONDS + DRILL_MIN_GAP_SECONDS,
            DRILL_FIRST_DELAY_SECONDS + 2 * DRILL_MIN_GAP_SECONDS,
        ]);
    });

    it("compresses very long incidents into the drill window", () => {
        const offsets = drillOffsets(created, [after(600), after(4 * 3600)]);
        expect(offsets.at(-1)).toBe(DRILL_MAX_TOTAL_SECONDS);
    });

    it("never runs past the cap when many tickets arrive late", () => {
        const late = Array.from({ length: 50 }, (_, index) =>
            after(4 * 3600 + index),
        );
        const offsets = drillOffsets(created, late);
        expect(Math.max(...offsets)).toBeLessThanOrEqual(
            DRILL_MAX_TOTAL_SECONDS,
        );
        expect(offsets[0]).toBeGreaterThanOrEqual(DRILL_FIRST_DELAY_SECONDS);
        expect(
            offsets.every(
                (offset, index) =>
                    index === 0 || offset > (offsets[index - 1] ?? 0),
            ),
        ).toBe(true);
    });

    it("keeps the full gap when tickets cluster at the end", () => {
        const offsets = drillOffsets(created, [
            after(60),
            after(4 * 3600 - 2),
            after(4 * 3600 - 1),
            after(4 * 3600),
        ]);
        expect(offsets.at(-1)).toBe(DRILL_MAX_TOTAL_SECONDS);
        expect((offsets.at(-1) ?? 0) - (offsets.at(-2) ?? 0)).toBe(
            DRILL_MIN_GAP_SECONDS,
        );
    });

    it("returns nothing for an incident without tickets", () => {
        expect(drillOffsets(created, [])).toEqual([]);
    });
});

describe("seed incidents", () => {
    it("carries money and payment phrasing in every incident", () => {
        expect(SEED_INCIDENTS.length).toBeGreaterThanOrEqual(3);
        for (const seed of SEED_INCIDENTS) {
            const text = seed.tickets.map((ticket) => ticket.text).join("\n");
            expect(parseAmounts(text).length).toBeGreaterThan(0);
            expect(signalsIn(text).length).toBeGreaterThan(0);
        }
    });
});
