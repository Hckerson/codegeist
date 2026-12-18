import type { Actor } from "@/lib/types/replay";

export const MOCK_PEOPLE = {
    amaka: { accountId: "mock-amaka", displayName: "Amaka Obi" },
    tunde: { accountId: "mock-tunde", displayName: "Tunde Bakare" },
    zainab: { accountId: "mock-zainab", displayName: "Zainab Yusuf" },
} as const satisfies Record<string, Actor>;

export const MOCK_CURRENCY = "NGN";

export const MOCK_INCIDENT_KEY = "PAY-142";

export const MOCK_PROJECT_KEY = "PAY";

export const MOCK_SITE_URL = "https://hckerson-dev.atlassian.net";
