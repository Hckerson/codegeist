import { describe, expect, it } from "vitest";
import { meterReadings } from "@/lib/replay/meter";

describe("meterReadings", () => {
    it("reads total, rate and share of the final loss", () => {
        const [reading] = meterReadings(
            [{ currency: "NGN", amountMinor: 50_000_000 }],
            [{ currency: "NGN", amountMinor: 200_000_000 }],
            30,
        );
        expect(reading?.share).toBe(0.25);
        expect(reading?.total).toBe("₦500,000.00");
        expect(reading?.totalCompact).toBe("₦500K");
        expect(reading?.perHour).toBe("₦1M");
    });

    it("is empty before any money event", () => {
        expect(meterReadings([], [], 0)).toEqual([]);
    });

    it("guards a zero final total", () => {
        const [reading] = meterReadings(
            [{ currency: "USD", amountMinor: 0 }],
            [],
            10,
        );
        expect(reading?.share).toBe(0);
    });
});
