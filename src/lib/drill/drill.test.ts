import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ResponseMetrics } from "../../../shared/drill";
import { drillStatus } from "./drill";
import type { DrillRecord } from "./store";

const calls = vi.hoisted(() => ({
    getIssue: vi.fn(),
    getRun: vi.fn(),
    linkedTickets: vi.fn(),
    metricsOf: vi.fn(),
    getDrillRecord: vi.fn(),
    saveDrillRecord: vi.fn(),
}));

vi.mock("../sources/jira", async (actual) => ({
    ...(await actual<typeof import("../sources/jira")>()),
    jiraAs: () => ({}),
    getIssue: calls.getIssue,
}));
vi.mock("../replay/build", () => ({ linkedTickets: calls.linkedTickets }));
vi.mock("../staging/run", () => ({ getRun: calls.getRun }));
vi.mock("./metrics", () => ({ metricsOf: calls.metricsOf }));
vi.mock("./store", () => ({
    getDrillRecord: calls.getDrillRecord,
    saveDrillRecord: calls.saveDrillRecord,
}));

const RECORD: DrillRecord = {
    drillKey: "PAY-300",
    originalKey: "PAY-142",
    runId: "run-1",
    startedAt: "2026-12-18T09:00:00.000Z",
};

const metrics = (fixMinutes: number): ResponseMetrics => ({
    firstActionMinutes: 2,
    fixMinutes,
    moneyLostMinor: fixMinutes * 100,
    currency: "NGN",
});

const resolvedIssue = (key: string) => ({
    key,
    fields: { resolutiondate: "2026-12-18T10:00:00.000Z" },
});

describe("drillStatus score", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        calls.getRun.mockResolvedValue({ steps: [{}, {}] });
        calls.linkedTickets.mockResolvedValue([{}, {}]);
        calls.getIssue.mockImplementation((_jira: unknown, key: string) =>
            Promise.resolve(resolvedIssue(key)),
        );
        calls.metricsOf
            .mockResolvedValueOnce(metrics(40))
            .mockResolvedValueOnce(metrics(25));
    });

    it("scores a resolved drill once and saves the score on the record", async () => {
        calls.getDrillRecord.mockResolvedValue(RECORD);
        const status = await drillStatus("PAY-300");
        expect(status.status).toBe("done");
        expect(status.score?.moneySavedMinor).toBe(1_500);
        expect(calls.saveDrillRecord).toHaveBeenCalledWith({
            ...RECORD,
            score: status.score,
            progress: { stepCount: 2, ticketsArrived: 2 },
        });
    });

    it("returns the saved score without touching Jira", async () => {
        calls.getDrillRecord.mockResolvedValue(RECORD);
        const first = await drillStatus("PAY-300");
        const saved = calls.saveDrillRecord.mock.calls[0]?.[0] as DrillRecord;
        vi.clearAllMocks();
        calls.getDrillRecord.mockResolvedValue(saved);
        const second = await drillStatus("PAY-300");
        expect(second).toEqual(first);
        expect(calls.getIssue).not.toHaveBeenCalled();
        expect(calls.metricsOf).not.toHaveBeenCalled();
        expect(calls.saveDrillRecord).not.toHaveBeenCalled();
    });
});
