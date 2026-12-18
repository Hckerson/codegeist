import { MINOR_UNITS_PER_MAJOR, MONEY_LOCALE } from "@/lib/constants";
import type { Money } from "@/lib/types/replay";

const formatters = new Map<string, Intl.NumberFormat>();

const formatterFor = (currency: string, compact: boolean) => {
    const key = `${currency}:${compact}`;
    const cached = formatters.get(key);
    if (cached) return cached;
    const formatter = new Intl.NumberFormat(MONEY_LOCALE, {
        style: "currency",
        currency,
        currencyDisplay: "narrowSymbol",
        notation: compact ? "compact" : "standard",
        minimumFractionDigits: compact ? 0 : 2,
        maximumFractionDigits: compact ? 1 : 2,
    });
    formatters.set(key, formatter);
    return formatter;
};

export const formatMoney = (
    { amountMinor, currency }: Money,
    { compact = false }: { compact?: boolean } = {},
) =>
    formatterFor(currency, compact).format(
        amountMinor / MINOR_UNITS_PER_MAJOR,
    );

export const sumMoney = (amounts: readonly Money[]): Money[] => {
    const totals = new Map<string, number>();
    for (const { currency, amountMinor } of amounts) {
        totals.set(currency, (totals.get(currency) ?? 0) + amountMinor);
    }
    return [...totals].map(([currency, amountMinor]) => ({
        currency,
        amountMinor,
    }));
};
