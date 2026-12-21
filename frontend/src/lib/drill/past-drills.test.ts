import { describe, expect, it } from "vitest";
import { pastDrillRows } from "@/lib/drill/past-drills";
import { MOCK_DRILL } from "@/lib/mocks/drill";
import type { DrillSummary } from "@/lib/types/drill";

const drill = (
    key: string,
    overrides: Partial<DrillSummary> = {},
): DrillSummary => ({
    drillKey: key,
    originalKey: "PAY-142",
    title: `Drill: ${key}`,
    startedAt: "2026-12-19T09:00:00+01:00",
    status: "done",
    score: MOCK_DRILL.score,
    ...overrides,
});

describe("past drills", () => {
    it("keeps the server order and shows the scored verdict and money saved", () => {
        const rows = pastDrillRows([drill("DRILL-9"), drill("DRILL-7")]);
        expect(rows.map((r) => r.drillKey)).toEqual(["DRILL-9", "DRILL-7"]);
        expect(rows[0]).toMatchObject({ verdict: "Faster", tone: "good" });
        expect(rows[0]?.saved).toMatch(/1,622,000\.00 saved$/);
    });

    it("labels running and unscored drills without a money figure", () => {
        const [running, unscored] = pastDrillRows([
            drill("DRILL-9", { status: "running", score: null }),
            drill("DRILL-8", { score: null }),
        ]);
        expect(running).toMatchObject({ verdict: "Running", saved: null });
        expect(unscored).toMatchObject({
            verdict: "Done",
            saved: "Scoring when opened",
        });
    });
});
