import { describe, expect, it } from "vitest";
import type { DrillScore } from "../../../shared/drill";
import type { JiraIssue } from "../sources/jira-schemas";
import { joinDrills } from "./list";
import type { DrillRecord } from "./store";

const issue = (key: string, resolutiondate: string | null): JiraIssue => ({
    id: key,
    key,
    fields: {
        summary: `Drill: ${key}`,
        created: "2026-12-18T10:00:00.000+0100",
        resolutiondate,
        components: [],
        labels: ["black-box-drill"],
    },
});

const metrics = {
    firstActionMinutes: 4,
    fixMinutes: 20,
    moneyLostMinor: 1_000,
    currency: "NGN",
};

const score: DrillScore = {
    original: metrics,
    drill: metrics,
    firstActionDeltaMinutes: 0,
    fixDeltaMinutes: 0,
    moneySavedMinor: 0,
    verdict: "same",
};

const record = (drillKey: string, saved?: DrillScore): DrillRecord => ({
    drillKey,
    originalKey: "PAY-142",
    runId: `run-${drillKey}`,
    startedAt: "2026-12-18T09:00:00.000Z",
    ...(saved ? { score: saved } : {}),
});

describe("joinDrills", () => {
    it("keeps the JQL order, drops issues with no record, uses saved scores", () => {
        const drills = joinDrills(
            [
                issue("PAY-300", null),
                issue("PAY-299", "2026-12-18T11:00:00.000+0100"),
                issue("PAY-298", null),
            ],
            [record("PAY-299", score), record("PAY-300")],
        );
        expect(drills.map((d) => d.drillKey)).toEqual(["PAY-300", "PAY-299"]);
        expect(drills[0]).toMatchObject({
            status: "running",
            score: null,
            originalKey: "PAY-142",
            title: "Drill: PAY-300",
        });
        expect(drills[1]).toMatchObject({ status: "done", score });
    });
});
