import { describe, expect, it } from "vitest";
import {
    durationMinutes,
    exposureOf,
    parseAmounts,
    totalsByCurrency,
} from "./money";

describe("parseAmounts", () => {
    it("reads symbol amounts with thousands separators and decimals", () => {
        expect(parseAmounts("I was charged ₦45,000.50 twice")).toEqual([
            { currency: "NGN", amountMinor: 4_500_050 },
        ]);
    });

    it("applies k/m/b suffixes", () => {
        expect(parseAmounts("we lost ₦4.1m and $2k")).toEqual([
            { currency: "NGN", amountMinor: 410_000_000 },
            { currency: "USD", amountMinor: 200_000 },
        ]);
    });

    it("reads currency codes and words before or after the number", () => {
        expect(
            parseAmounts("NGN 1,200 debited, then 300 naira and 15 USD"),
        ).toEqual([
            { currency: "NGN", amountMinor: 120_000 },
            { currency: "NGN", amountMinor: 30_000 },
            { currency: "USD", amountMinor: 1_500 },
        ]);
    });

    it("does not read a suffix from the next word", () => {
        expect(parseAmounts("$50 more than expected")).toEqual([
            { currency: "USD", amountMinor: 5_000 },
        ]);
    });

    it("ignores bare numbers and zero amounts", () => {
        expect(parseAmounts("order 12345 failed at step 2, ₦0")).toEqual([]);
    });

    it("counts an overlapping code-and-word match once", () => {
        expect(parseAmounts("NGN 500 naira")).toHaveLength(1);
    });
});

describe("totals and exposure", () => {
    it("sums per currency", () => {
        expect(
            totalsByCurrency([
                { currency: "NGN", amountMinor: 100 },
                { currency: "USD", amountMinor: 5 },
                { currency: "NGN", amountMinor: 50 },
            ]),
        ).toEqual([
            { currency: "NGN", amountMinor: 150 },
            { currency: "USD", amountMinor: 5 },
        ]);
    });

    it("measures minutes between ISO times and never goes negative", () => {
        expect(
            durationMinutes("2026-12-18T14:00:00Z", "2026-12-18T16:30:00Z"),
        ).toBe(150);
        expect(
            durationMinutes("2026-12-18T16:00:00Z", "2026-12-18T14:00:00Z"),
        ).toBe(0);
    });

    it("spreads the total over the incident's hours", () => {
        expect(
            exposureOf(
                [{ currency: "NGN", amountMinor: 1_000_000 }],
                "2026-12-18T14:00:00Z",
                "2026-12-18T16:00:00Z",
            ),
        ).toEqual([
            { currency: "NGN", totalMinor: 1_000_000, perHourMinor: 500_000 },
        ]);
    });
});
