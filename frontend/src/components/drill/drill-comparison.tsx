import { DeltaBadge } from "@/components/ui/delta-badge";
import { DRILL_COPY, DRILL_PAGE_COPY, MONEY_LOCALE } from "@/lib/constants";
import { deltaFormat } from "@/lib/drill/delta-format";
import { scoreLines } from "@/lib/drill/view-model";
import { cn } from "@/lib/utils/cn";
import type { DrillScore } from "@/lib/types/drill";

const HEAD =
    "text-stealth-12-5 text-text-muted py-2 pe-4 text-start font-normal";
const CELL = "border-border-light border-t py-3 pe-4 align-middle";

export function DrillComparison({ score }: { score: DrillScore }) {
    return (
        <table className="text-stealth-13 w-full border-collapse">
            <caption className="sr-only">{DRILL_PAGE_COPY.comparison}</caption>
            <thead>
                <tr>
                    <th scope="col" className={HEAD}>
                        {DRILL_PAGE_COPY.measure}
                    </th>
                    <th scope="col" className={HEAD}>
                        {DRILL_COPY.original}
                    </th>
                    <th scope="col" className={HEAD}>
                        {DRILL_COPY.drill}
                    </th>
                    <th scope="col" className={HEAD}>
                        {DRILL_PAGE_COPY.change}
                    </th>
                </tr>
            </thead>
            <tbody>
                {scoreLines(score).map((line) => (
                    <tr key={line.metric}>
                        <th
                            scope="row"
                            className={cn(
                                CELL,
                                "text-text-muted text-start font-normal",
                            )}
                        >
                            {line.label}
                        </th>
                        <td className={cn(CELL, "text-text tabular-nums")}>
                            {line.original}
                        </td>
                        <td className={cn(CELL, "text-text tabular-nums")}>
                            {line.drill}
                        </td>
                        <td className={CELL}>
                            <DeltaBadge
                                value={line.deltaValue}
                                unit="number"
                                decimals={line.currency ? 2 : 0}
                                format={deltaFormat(line)}
                                tone={line.tone}
                                locale={MONEY_LOCALE}
                                emptyLabel={DRILL_COPY.noData}
                                flatLabel={DRILL_COPY.deltaSame}
                            />
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
