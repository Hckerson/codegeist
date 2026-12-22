export const PAYMENT_SIGNALS: readonly string[] = [
    "charged twice",
    "double charge",
    "double debit",
    "debited twice",
    "duplicate charge",
    "duplicate payment",
    "refund",
    "reversal",
    "chargeback",
    "webhook",
    "payment failed",
    "payment pending",
    "not credited",
    "settlement",
    "idempotency",
    "timeout",
];

export const GENERIC_SIGNALS: ReadonlySet<string> = new Set([
    "refund",
    "reversal",
    "webhook",
    "payment failed",
    "payment pending",
    "not credited",
    "settlement",
    "idempotency",
    "timeout",
]);

export const STOPWORDS: ReadonlySet<string> = new Set([
    "a",
    "an",
    "and",
    "are",
    "as",
    "at",
    "be",
    "but",
    "by",
    "for",
    "from",
    "has",
    "have",
    "i",
    "in",
    "is",
    "it",
    "its",
    "my",
    "of",
    "on",
    "or",
    "our",
    "that",
    "the",
    "this",
    "to",
    "was",
    "we",
    "were",
    "with",
    "you",
    "your",
    "me",
    "after",
    "again",
    "still",
    "please",
    "can",
    "not",
    "no",
    "just",
    "they",
    "them",
    "there",
    "been",
    "did",
    "do",
    "will",
    "when",
]);

export const MIN_KEYWORD_LENGTH = 3;

export const ANTIBODY_KEYWORD_LIMIT = 12;

export const MATCH_WEIGHTS = {
    signals: 0.55,
    keywords: 0.3,
    component: 0.15,
} as const;

export const MATCH_THRESHOLD = 0.25;

export const NARRATIVE_TIME_LOCALE = "en-GB";

export const NARRATIVE_TIME_FORMAT: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: "UTC",
};

export const NARRATIVE_TIME_ZONE_LABEL = "UTC";
