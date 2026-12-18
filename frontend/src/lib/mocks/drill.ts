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
};
