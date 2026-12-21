import { describe, expect, it } from "vitest";
import { liveExposure, liveStatus } from "@/lib/incidents/live-status";
import type { IncidentSummary } from "@/lib/types/replay";

const incident = (
    key: string,
    overrides: Partial<IncidentSummary> = {},
): IncidentSummary => ({
    incidentKey: key,
    title: key,
    component: "checkout",
    startedAt: "2026-12-17T12:00:00Z",
    resolvedAt: null,
    status: null,
    exposure: [{ currency: "NGN", totalMinor: 100_000, perHourMinor: 50_000 }],
    hasAntibody: false,
    ...overrides,
});

describe("live status", () => {
    it("sums exposure of live incidents only, per currency", () => {
        expect(
            liveExposure([
                incident("A"),
                incident("B"),
                incident("C", { resolvedAt: "2026-12-17T13:00:00Z" }),
                incident("D", {
                    exposure: [
                        { currency: "USD", totalMinor: 5_000, perHourMinor: 0 },
                    ],
                }),
            ]),
        ).toEqual([
            { currency: "NGN", amountMinor: 200_000 },
            { currency: "USD", amountMinor: 5_000 },
        ]);
    });

    it("counts live incidents and formats the money at risk", () => {
        const status = liveStatus([incident("A"), incident("B")]);
        expect(status.liveCount).toBe(2);
        expect(status.moneyAtRisk).toMatch(/2K/);
        expect(status.moneyAtRisk).not.toBe("None recorded");
    });

    it("reports no exposure when nothing live has a cost", () => {
        const status = liveStatus([incident("A", { exposure: [] })]);
        expect(status.liveCount).toBe(1);
        expect(status.moneyAtRisk).toBe("None recorded");
    });

    it("is quiet when nothing is live", () => {
        const status = liveStatus([
            incident("A", { resolvedAt: "2026-12-17T13:00:00Z" }),
        ]);
        expect(status).toEqual({
            liveCount: 0,
            exposure: [],
            moneyAtRisk: "None recorded",
        });
    });
});
