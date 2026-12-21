import type { ActionOutput } from "@shared/actions";
import { MOCK_CURRENCY } from "@/lib/mocks/people";

export const MOCK_DRILL_KEY = "DRILL-7";

export const MOCK_DRILL: ActionOutput<"getDrill"> = {
    drillKey: MOCK_DRILL_KEY,
    status: "done",
    score: {
        original: {
            firstActionMinutes: 7,
            fixMinutes: 122,
            moneyLostMinor: 214_600_000,
            currency: MOCK_CURRENCY,
        },
        drill: {
            firstActionMinutes: 3,
            fixMinutes: 38,
            moneyLostMinor: 52_400_000,
            currency: MOCK_CURRENCY,
        },
        firstActionDeltaMinutes: -4,
        fixDeltaMinutes: -84,
        moneySavedMinor: 162_200_000,
        verdict: "faster",
    },
    stepCount: 5,
    ticketsArrived: 5,
};

export const MOCK_DRILL_STARTED: ActionOutput<"startDrill"> = {
    drillKey: MOCK_DRILL_KEY,
    startedAt: "2026-12-19T09:00:00+01:00",
};

export const MOCK_DRILL_RUNNING: ActionOutput<"getDrill"> = {
    drillKey: MOCK_DRILL_KEY,
    status: "running",
    score: null,
    stepCount: 5,
    ticketsArrived: 2,
};

export const MOCK_DRILL_START_FAILURE = {
    code: "INTERNAL",
    message: "The Forge resolver could not complete the request",
} as const;

export const MOCK_DRILLS: ActionOutput<"listDrills"> = [
    {
        drillKey: "DRILL-9",
        originalKey: "PAY-118",
        title: "Drill: Bank transfer webhooks delayed",
        startedAt: "2026-12-20T10:00:00+01:00",
        status: "running",
        score: null,
    },
    {
        drillKey: MOCK_DRILL_KEY,
        originalKey: "PAY-142",
        title: "Drill: Card checkout failing at 3DS",
        startedAt: "2026-12-19T09:00:00+01:00",
        status: "done",
        score: MOCK_DRILL.score,
    },
];
