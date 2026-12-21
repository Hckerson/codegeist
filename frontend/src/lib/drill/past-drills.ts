import { DRILL_COPY, DRILL_PAGE_COPY } from "@/lib/constants";
import { verdictCopy, type VerdictTone } from "@/lib/drill/view-model";
import { formatMoney } from "@/lib/utils/money";
import type { DrillScore, DrillSummary } from "@/lib/types/drill";

export type PastDrillRow = {
    drillKey: string;
    originalKey: string;
    startedAt: string;
    verdict: string;
    tone: VerdictTone;
    saved: string | null;
};

const savedText = (score: DrillScore) => {
    const currency = score.original.currency ?? score.drill.currency;
    if (!currency) return DRILL_COPY.noData;
    return DRILL_PAGE_COPY.savedLine(
        formatMoney({
            amountMinor: Math.max(score.moneySavedMinor, 0),
            currency,
        }),
    );
};

const describe = (
    drill: DrillSummary,
): { label: string; tone: VerdictTone; saved: string | null } => {
    if (drill.score)
        return {
            ...verdictCopy(drill.score.verdict),
            saved: savedText(drill.score),
        };
    if (drill.status === "running")
        return {
            label: DRILL_PAGE_COPY.runningVerdict,
            tone: "neutral",
            saved: null,
        };
    return {
        label: DRILL_PAGE_COPY.doneVerdict,
        tone: "neutral",
        saved: DRILL_PAGE_COPY.awaitingScore,
    };
};

export const pastDrillRows = (
    drills: readonly DrillSummary[],
): PastDrillRow[] =>
    drills.map((drill) => {
        const { label, tone, saved } = describe(drill);
        return {
            drillKey: drill.drillKey,
            originalKey: drill.originalKey,
            startedAt: drill.startedAt,
            verdict: label,
            tone,
            saved,
        };
    });
