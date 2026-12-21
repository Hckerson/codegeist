import { describe, expect, it } from "vitest";
import {
    antibodyCoverage,
    monthSummary,
    responderRisks,
} from "@/lib/incidents/aside";
import type { IncidentSummary, SingleResponder } from "@/lib/types/replay";

const NOW = new Date("2026-12-17T12:00:00Z");

const incident = (
    key: string,
    startedAt: string,
    overrides: Partial<IncidentSummary> = {},
): IncidentSummary => ({
    incidentKey: key,
    title: key,
    component: "checkout",
    startedAt,
    resolvedAt: "2026-12-17T13:00:00Z",
    status: null,
    exposure: [{ currency: "NGN", totalMinor: 100_000, perHourMinor: 50_000 }],
    hasAntibody: false,
    ...overrides,
});

const responder = (component: string, keys: string[]): SingleResponder => ({
    component,
    accountId: `id-${component}`,
    displayName: `Owner of ${component}`,
    incidentKeys: keys,
});

describe("incidents aside", () => {
    it("totals this month's money and counts, and every live incident", () => {
        const summary = monthSummary(
            [
                incident("A", "2026-12-10T12:00:00Z"),
                incident("B", "2026-12-15T12:00:00Z", { resolvedAt: null }),
                incident("C", "2026-11-12T12:00:00Z", { resolvedAt: null }),
            ],
            NOW,
        );
        expect(summary.count).toBe(2);
        expect(summary.liveNow).toBe(2);
        expect(summary.moneyLost).toContain("2,000.00");
    });

    it("says none recorded when nothing was lost this month", () => {
        const summary = monthSummary(
            [incident("A", "2026-12-10T12:00:00Z", { exposure: [] })],
            NOW,
        );
        expect(summary.moneyLost).toBe("None recorded");
    });

    it("counts antibody coverage over resolved incidents only", () => {
        expect(
            antibodyCoverage([
                incident("A", "2026-12-10T12:00:00Z", { hasAntibody: true }),
                incident("B", "2026-12-11T12:00:00Z"),
                incident("C", "2026-12-12T12:00:00Z", { resolvedAt: null }),
            ]),
        ).toEqual({ remembered: 1, notYet: 1, total: 2 });
    });

    it("ranks single-responder risks by incident count", () => {
        const risks = responderRisks([
            responder("search", ["S-1"]),
            responder("checkout", ["P-1", "P-2"]),
        ]);
        expect(risks.map((r) => r.component)).toEqual(["checkout", "search"]);
        expect(risks[0]?.incidents).toBe("2 incidents");
        expect(risks[1]?.incidents).toBe("1 incident");
    });
});
