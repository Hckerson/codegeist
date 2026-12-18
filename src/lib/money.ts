import type { Exposure, Money } from "../../shared/replay";
import {
    AMOUNT_MULTIPLIERS,
    CURRENCY_SYMBOLS,
    CURRENCY_WORDS,
    MINOR_UNITS_PER_MAJOR,
    MINUTES_PER_HOUR,
    MS_PER_MINUTE,
} from "./constants";

type Found = { start: number; end: number; money: Money };

const NUMBER = String.raw`(\d[\d,]*(?:\.\d+)?)`;
const SUFFIX = String.raw`(?:\s?([kmb])\b)?`;
const SYMBOLS = Object.keys(CURRENCY_SYMBOLS)
    .map((symbol) => symbol.replace(/[$]/g, String.raw`\$`))
    .join("");
const WORDS = Object.keys(CURRENCY_WORDS).join("|");

const SYMBOL_FIRST = new RegExp(`([${SYMBOLS}])\\s?${NUMBER}${SUFFIX}`, "gi");
const WORD_FIRST = new RegExp(`\\b(${WORDS})\\s?${NUMBER}${SUFFIX}`, "gi");
const WORD_AFTER = new RegExp(
    `${NUMBER}(?:\\s?([kmb]))?\\s?(${WORDS})\\b`,
    "gi",
);

const toMinor = (digits: string, suffix: string | undefined): number => {
    const value = Number.parseFloat(digits.replace(/,/g, ""));
    const multiplier = suffix
        ? (AMOUNT_MULTIPLIERS[suffix.toLowerCase()] ?? 1)
        : 1;
    return Math.round(value * multiplier * MINOR_UNITS_PER_MAJOR);
};

const collect = (
    text: string,
    pattern: RegExp,
    read: (match: RegExpMatchArray) => Money | null,
): Found[] =>
    [...text.matchAll(pattern)].flatMap((match) => {
        const money = read(match);
        const start = match.index ?? 0;
        return money && money.amountMinor > 0
            ? [{ start, end: start + match[0].length, money }]
            : [];
    });

const currencyOfWord = (word: string | undefined): string | null =>
    word ? (CURRENCY_WORDS[word.toLowerCase()] ?? null) : null;

const moneyOf = (
    currency: string | null | undefined,
    digits: string | undefined,
    suffix: string | undefined,
): Money | null =>
    currency && digits
        ? { currency, amountMinor: toMinor(digits, suffix) }
        : null;

export const parseAmounts = (text: string): Money[] => {
    const found = [
        ...collect(text, SYMBOL_FIRST, (m) =>
            moneyOf(m[1] ? CURRENCY_SYMBOLS[m[1]] : null, m[2], m[3]),
        ),
        ...collect(text, WORD_FIRST, (m) =>
            moneyOf(currencyOfWord(m[1]), m[2], m[3]),
        ),
        ...collect(text, WORD_AFTER, (m) =>
            moneyOf(currencyOfWord(m[3]), m[1], m[2]),
        ),
    ].sort((a, b) => a.start - b.start);

    const kept: Found[] = [];
    for (const item of found) {
        const last = kept.at(-1);
        if (!last || item.start >= last.end) {
            kept.push(item);
        }
    }
    return kept.map((item) => item.money);
};

export const totalsByCurrency = (amounts: readonly Money[]): Money[] => {
    const totals = new Map<string, number>();
    for (const { currency, amountMinor } of amounts) {
        totals.set(currency, (totals.get(currency) ?? 0) + amountMinor);
    }
    return [...totals].map(([currency, amountMinor]) => ({
        currency,
        amountMinor,
    }));
};

export const durationMinutes = (fromIso: string, toIso: string): number =>
    Math.max(0, (Date.parse(toIso) - Date.parse(fromIso)) / MS_PER_MINUTE);

export const exposureOf = (
    amounts: readonly Money[],
    startedAt: string,
    endedAt: string,
): Exposure[] => {
    const hours =
        Math.max(durationMinutes(startedAt, endedAt), 1) / MINUTES_PER_HOUR;
    return totalsByCurrency(amounts).map(({ currency, amountMinor }) => ({
        currency,
        totalMinor: amountMinor,
        perHourMinor: Math.round(amountMinor / hours),
    }));
};
