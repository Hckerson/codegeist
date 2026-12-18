export const INVALID_PAYLOAD = "The request payload is invalid";

export const RESOLVER_FAILED =
    "The Forge resolver could not complete the request";

export const MINOR_UNITS_PER_MAJOR = 100;

export const MINUTES_PER_HOUR = 60;

export const MS_PER_MINUTE = 60_000;

export const CURRENCY_SYMBOLS: Readonly<Record<string, string>> = {
    "₦": "NGN",
    $: "USD",
    "€": "EUR",
    "£": "GBP",
};

export const CURRENCY_WORDS: Readonly<Record<string, string>> = {
    ngn: "NGN",
    naira: "NGN",
    usd: "USD",
    dollars: "USD",
    eur: "EUR",
    euros: "EUR",
    gbp: "GBP",
    pounds: "GBP",
};

export const AMOUNT_MULTIPLIERS: Readonly<Record<string, number>> = {
    k: 1_000,
    m: 1_000_000,
    b: 1_000_000_000,
};

export const EVENT_TIME_MAX_GAP_MINUTES = 5;
