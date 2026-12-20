import { describe, expect, it } from "vitest";
import {
    drillCandidates,
    formatDuration,
    groupByDay,
    incidentRow,
    incidentRows,
    incidentsViewState,
    statusChip,
} from "@/lib/incidents/rows";
import { MOCK_INCIDENTS } from "@/lib/mocks/incidents";
import type { IncidentSummary } from "@/lib/types/replay";

const NOW = new Date("2026-12-17T11:45:00+01:00");

const fixture = (index: number): IncidentSummary => {
    const incident = MOCK_INCIDENTS[index];
    if (!incident) throw new Error("fixture");
    return incident;
};

describe("incident rows", () => {
    it("sorts live first and builds every column", () => {
        const rows = incidentRows(MOCK_INCIDENTS, NOW);
        expect(rows.map((row) => row.incidentKey)).toEqual([
            "PAY-157",
            "PAY-142",
            "PAY-118",
        ]);
        const [live] = rows;
        expect(live?.status).toEqual({
            label: "In Progress",
            category: "indeterminate",
            live: true,
        });
        expect(live?.duration).toBe("1 h 0 min");
        expect(live?.severity).toBe("high");
    });

    it("rates severity from the worst hourly rate", () => {
        expect(incidentRow(fixture(1), NOW).severity).toBe("high");
        const quiet = [
            { currency: "NGN", totalMinor: 100_000, perHourMinor: 100_000 },
        ];
        expect(
            incidentRow({ ...fixture(1), exposure: quiet }, NOW).severity,
        ).toBe("low");
    });

    it("formats money lost, component and antibody badge", () => {
        const row = incidentRow(fixture(0), NOW);
        expect(row.moneyLost).toBe("₦2,146,000.00");
        expect(row.moneyLine).toBe("₦2,146,000.00 lost");
        expect(row.antibody).toEqual({ has: true, label: "Remembered" });
        const bare = incidentRow(
            {
                ...fixture(0),
                component: null,
                exposure: [],
                hasAntibody: false,
            },
            NOW,
        );
        expect(bare.component).toBe("No component");
        expect(bare.moneyLost).toBe("None recorded");
        expect(bare.moneyLine).toBe("None recorded");
        expect(bare.antibody.label).toBe("Not yet");
    });

    it("falls back to live or resolved when Jira gives no status", () => {
        expect(statusChip({ ...fixture(2), status: null }).label).toBe("Live");
        expect(statusChip({ ...fixture(0), status: null })).toEqual({
            label: "Resolved",
            category: "done",
            live: false,
        });
    });

    it("formats durations under and over an hour", () => {
        expect(formatDuration(38.4)).toBe("38 min");
        expect(formatDuration(122)).toBe("2 h 2 min");
    });

    it("offers only resolved incidents for a drill", () => {
        expect(
            drillCandidates(MOCK_INCIDENTS).map((i) => i.incidentKey),
        ).toEqual(["PAY-142", "PAY-118"]);
    });
});

describe("day groups", () => {
    it("groups consecutive rows that share a day, keeping order", () => {
        const rows = incidentRows(MOCK_INCIDENTS, NOW);
        const days = groupByDay(rows, (iso) => iso.slice(0, 7));
        expect(days.map((day) => [day.label, day.rows.length])).toEqual([
            ["2026-12", 2],
            ["2026-11", 1],
        ]);
    });
});

describe("incidents view state", () => {
    it("decides loading, error, empty and ready", () => {
        expect(incidentsViewState({ isError: false, data: undefined })).toBe(
            "loading",
        );
        expect(incidentsViewState({ isError: true, data: undefined })).toBe(
            "error",
        );
        expect(incidentsViewState({ isError: false, data: [] })).toBe("empty");
        expect(
            incidentsViewState({ isError: true, data: MOCK_INCIDENTS }),
        ).toBe("ready");
    });
});
