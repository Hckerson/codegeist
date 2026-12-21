import { Badge } from "@/components/ui/badge";
import { DRILL_COPY } from "@/lib/constants";
import { moneySaved } from "@/lib/drill/score-card";
import { VERDICT_VARIANT } from "@/lib/drill/verdict-variant";
import { verdictCopy } from "@/lib/drill/view-model";
import type { DrillScore } from "@/lib/types/drill";

export function DrillScoreHeadline({ score }: { score: DrillScore }) {
    const verdict = verdictCopy(score.verdict);
    const saved = moneySaved(score) ?? DRILL_COPY.noData;

    return (
        <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
                <p className="text-stealth-13 text-text-muted">
                    {DRILL_COPY.moneySaved}
                </p>
                <p className="text-h3 text-text tabular-nums">{saved}</p>
            </div>
            <Badge variant={VERDICT_VARIANT[verdict.tone]}>
                {verdict.label}
            </Badge>
        </div>
    );
}
