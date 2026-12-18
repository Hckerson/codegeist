import { describe, expect, it } from "vitest";
import { MOCK_INCIDENTS } from "@/lib/mocks/incidents";
import {
    incidentDuration,
    isLive,
    moneyLost,
    sortIncidents,
} from "@/lib/replay/incidents";

describe("incident helpers", () => {
    it("puts live incidents first, then newest", () => {
        expect(sortIncidents(MOCK_INCIDENTS).map((i) => i.incidentKey)).toEqual([
            "PAY-157",
            "PAY-142",
            "PAY-118",
        ]);
    });

    it("measures resolved and live durations", () => {
        const [resolved, , live] = MOCK_INCIDENTS;
        if (!resolved || !live) throw new Error("fixture");
        expect(incidentDuration(resolved, new Date())).toBe(122);
        expect(isLive(live)).toBe(true);
        expect(
            incidentDuration(live, new Date("2026-12-17T11:45:00+01:00")),
        ).toBe(60);
    });

    it("reads money lost from exposure", () => {
        const [resolved] = MOCK_INCIDENTS;
        if (!resolved) throw new Error("fixture");
        expect(moneyLost(resolved)).toEqual([
            { currency: "NGN", amountMinor: 214_600_000 },
        ]);
    });
});
