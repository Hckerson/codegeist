import { MIN_KEYWORD_LENGTH, PAYMENT_SIGNALS, STOPWORDS } from "./constants";

export const normalize = (text: string): string =>
    text
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, " ")
        .trim();

export const signalsIn = (text: string): string[] => {
    const padded = ` ${normalize(text)} `;
    return PAYMENT_SIGNALS.filter((signal) =>
        padded.includes(` ${normalize(signal)} `),
    );
};

const isKeyword = (token: string): boolean =>
    token.length >= MIN_KEYWORD_LENGTH &&
    !STOPWORDS.has(token) &&
    !/^\p{N}+$/u.test(token);

export const keywordsOf = (
    texts: readonly string[],
    limit: number,
): string[] => {
    const counts = new Map<string, number>();
    for (const token of texts.flatMap((text) => normalize(text).split(" "))) {
        if (isKeyword(token)) {
            counts.set(token, (counts.get(token) ?? 0) + 1);
        }
    }
    return [...counts]
        .sort(([a, x], [b, y]) => y - x || a.localeCompare(b))
        .slice(0, limit)
        .map(([token]) => token);
};
