import { describe, expect, it } from "vitest";
import {
    drillProgress,
    drillViewState,
    scoreLines,
    verdictCopy,
} from "@/lib/drill/view-model";
import { MOCK_DRILL, MOCK_DRILL_RUNNING } from "@/lib/mocks/drill";

const score = MOCK_DRILL.score;
if (!score) throw new Error("fixture");

const idle = { isPending: false, isError: false };
const noDrill = { data: undefined, isError: false };

describe("drill view state", () => {
    it("starts on the picker and reports starting and start errors", () => {
        expect(
            drillViewState({ drillKey: null, drill: noDrill, start: idle }),
        ).toBe("pick");
        expect(
            drillViewState({
                drillKey: null,
                drill: noDrill,
                start: { ...idle, isPending: true },
            }),
        ).toBe("starting");
        expect(
            drillViewState({
                drillKey: null,
                drill: noDrill,
                start: { ...idle, isError: true },
            }),
        ).toBe("startError");
    });

    it("follows the drill query once a drill is open", () => {
        const at = (drill: {
            data: typeof MOCK_DRILL | undefined;
            isError: boolean;
        }) => drillViewState({ drillKey: "DRILL-7", drill, start: idle });
        expect(at(noDrill)).toBe("loading");
        expect(at({ data: undefined, isError: true })).toBe("error");
        expect(at({ data: MOCK_DRILL_RUNNING, isError: false })).toBe(
            "running",
        );
        expect(at({ data: MOCK_DRILL, isError: true })).toBe("done");
    });
});

describe("drill progress", () => {
    it("counts arrived tickets", () => {
        expect(drillProgress(MOCK_DRILL_RUNNING)).toEqual({
            text: "2 of 5 tickets arrived",
            ratio: 0.4,
        });
    });

    it("never runs past the step count and uses the singular", () => {
        expect(
            drillProgress({
                ...MOCK_DRILL_RUNNING,
                stepCount: 1,
                ticketsArrived: 3,
            }).text,
        ).toBe("1 of 1 ticket arrived");
    });
});

describe("score lines", () => {
    it("labels and formats each metric", () => {
        expect(scoreLines(score)).toEqual([
            {
                metric: "firstAction",
                label: "Time to first action",
                original: "7 min",
                drill: "3 min",
                delta: "−4 min",
                deltaValue: -4,
                currency: null,
                improved: true,
                tone: "good",
            },
            {
                metric: "fix",
                label: "Time to fix",
                original: "122 min",
                drill: "38 min",
                delta: "−84 min",
                deltaValue: -84,
                currency: null,
                improved: true,
                tone: "good",
            },
            {
                metric: "moneyLost",
                label: "Money lost",
                original: "₦2,146,000.00",
                drill: "₦524,000.00",
                delta: "−₦1,622,000.00",
                deltaValue: -1_622_000,
                currency: "NGN",
                improved: true,
                tone: "good",
            },
        ]);
    });

    it("shows missing values, slower times and no change", () => {
        const lines = scoreLines({
            ...score,
            drill: { ...score.drill, fixMinutes: null },
            firstActionDeltaMinutes: 5,
            fixDeltaMinutes: null,
            moneySavedMinor: 0,
        });
        expect(lines.map((line) => line.delta)).toEqual([
            "+5 min",
            "—",
            "No change",
        ]);
        expect(lines[1]?.drill).toBe("—");
        expect(lines.map((line) => line.tone)).toEqual([
            "bad",
            "neutral",
            "neutral",
        ]);
    });
});

describe("verdict copy", () => {
    it("maps each verdict to a label and tone", () => {
        expect(verdictCopy("faster")).toEqual({
            label: "Faster",
            tone: "good",
        });
        expect(verdictCopy("slower")).toEqual({ label: "Slower", tone: "bad" });
        expect(verdictCopy("same")).toEqual({
            label: "Same pace",
            tone: "neutral",
        });
    });
});
