import { KeyValue } from "@/components/patterns/key-value";
import { KeyValueList } from "@/components/patterns/key-value-list";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { DeltaBadge } from "@/components/ui/delta-badge";
import { DRILL_COPY, MONEY_LOCALE } from "@/lib/constants";
import { moneySaved } from "@/lib/drill/score-card";
import {
    scoreLines,
    verdictCopy,
    type ScoreLine,
    type VerdictTone,
} from "@/lib/drill/view-model";
import type { DrillScore } from "@/lib/types/drill";

const VERDICT_VARIANT = {
    good: "success",
    bad: "incident",
    neutral: "secondary",
} as const satisfies Record<VerdictTone, string>;

const deltaFormat = (line: ScoreLine) =>
    line.currency
        ? ({
              style: "currency",
              currency: line.currency,
              currencyDisplay: "narrowSymbol",
          } as const)
        : ({ style: "unit", unit: "minute", unitDisplay: "short" } as const);

export function DrillScoreView({ score }: { score: DrillScore }) {
    const verdict = verdictCopy(score.verdict);
    const saved = moneySaved(score);

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
                <KeyValueList divided={false}>
                    <KeyValue
                        label={DRILL_COPY.moneySaved}
                        emptyLabel={DRILL_COPY.noData}
                    >
                        {saved}
                    </KeyValue>
                </KeyValueList>
                <Badge variant={VERDICT_VARIANT[verdict.tone]}>
                    {verdict.label}
                </Badge>
            </div>
            <ul className="grid gap-3 sm:grid-cols-3">
                {scoreLines(score).map((line) => (
                    <li key={line.metric}>
                        <Card className="h-full">
                            <CardContent>
                                <CardTitle>{line.label}</CardTitle>
                                <KeyValueList>
                                    <KeyValue label={DRILL_COPY.original}>
                                        {line.original}
                                    </KeyValue>
                                    <KeyValue label={DRILL_COPY.drill}>
                                        {line.drill}
                                    </KeyValue>
                                </KeyValueList>
                                <DeltaBadge
                                    value={line.deltaValue}
                                    unit="number"
                                    decimals={line.currency ? 2 : 0}
                                    format={deltaFormat(line)}
                                    tone={line.tone}
                                    locale={MONEY_LOCALE}
                                    emptyLabel={DRILL_COPY.noData}
                                    flatLabel={DRILL_COPY.deltaSame}
                                    className="self-start"
                                />
                            </CardContent>
                        </Card>
                    </li>
                ))}
            </ul>
        </div>
    );
}
