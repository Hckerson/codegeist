import { describe, expect, it } from "vitest";
import { antibodySeverity, severityOf } from "./severity";

const perHour = (major: number) => [
    { currency: "NGN", totalMinor: 0, perHourMinor: major * 100 },
];

describe("severityOf", () => {
    it("is low with no exposure", () => {
        expect(severityOf([])).toBe("low");
    });

    it("steps up at each per-hour threshold", () => {
        expect(severityOf(perHour(24_999))).toBe("low");
        expect(severityOf(perHour(25_000))).toBe("medium");
        expect(severityOf(perHour(100_000))).toBe("high");
    });

    it("uses the worst currency", () => {
        expect(severityOf([...perHour(10), ...perHour(2_000_000)])).toBe(
            "high",
        );
    });
});

describe("antibodySeverity", () => {
    const lost = (major: number) => [
        { amountMinor: major * 100, currency: "NGN" },
    ];

    it("has no severity without a time to fix", () => {
        expect(
            antibodySeverity({
                moneyLost: lost(5_000_000),
                timeToFixMinutes: null,
            }),
        ).toBeNull();
    });

    it("spreads the loss over the time to fix", () => {
        expect(
            antibodySeverity({
                moneyLost: lost(100_000),
                timeToFixMinutes: 30,
            }),
        ).toBe("high");
        expect(
            antibodySeverity({
                moneyLost: lost(100_000),
                timeToFixMinutes: 120,
            }),
        ).toBe("medium");
    });

    it("floors the duration at one minute", () => {
        expect(
            antibodySeverity({ moneyLost: lost(20_000), timeToFixMinutes: 0 }),
        ).toBe("high");
    });
});
