import { describe, expect, it } from "vitest";
import { formatMoney, sumMoney } from "@/lib/utils/money";

describe("formatMoney", () => {
    it("formats integer minor units with two decimals", () => {
        expect(formatMoney({ amountMinor: 1_850_050, currency: "NGN" })).toBe(
            "₦18,500.50",
        );
    });

    it("formats compactly for meters", () => {
        expect(
            formatMoney(
                { amountMinor: 214_600_000, currency: "NGN" },
                { compact: true },
            ),
        ).toBe("₦2.1M");
    });
});

describe("sumMoney", () => {
    it("sums per currency in first-seen order", () => {
        expect(
            sumMoney([
                { amountMinor: 100, currency: "NGN" },
                { amountMinor: 50, currency: "USD" },
                { amountMinor: 25, currency: "NGN" },
            ]),
        ).toEqual([
            { amountMinor: 125, currency: "NGN" },
            { amountMinor: 50, currency: "USD" },
        ]);
    });
});
