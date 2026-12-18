import { ratePerHour } from "@/lib/replay/frames";
import type { Money } from "@/lib/types/replay";
import { formatMoney } from "@/lib/utils/money";

export type MeterReading = {
    currency: string;
    total: string;
    totalCompact: string;
    perHour: string;
    share: number;
};

export const meterReadings = (
    atOffset: readonly Money[],
    finalTotals: readonly Money[],
    elapsedMinutes: number,
): MeterReading[] =>
    atOffset.map((amount) => {
        const final =
            finalTotals.find((total) => total.currency === amount.currency)
                ?.amountMinor ?? amount.amountMinor;
        return {
            currency: amount.currency,
            total: formatMoney(amount),
            totalCompact: formatMoney(amount, { compact: true }),
            perHour: formatMoney(ratePerHour(amount, elapsedMinutes), {
                compact: true,
            }),
            share: final > 0 ? Math.min(amount.amountMinor / final, 1) : 0,
        };
    });
