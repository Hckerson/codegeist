import { Badge } from "@/components/ui/badge";
import { DRILL_PAGE_COPY } from "@/lib/constants";
import { pastDrillRows } from "@/lib/drill/past-drills";
import { VERDICT_VARIANT } from "@/lib/drill/verdict-variant";
import type { DrillSummary } from "@/lib/types/drill";
import { formatLocalTime } from "@/lib/utils/local-time";

export function PastDrillsList({
    drills,
    onOpen,
}: {
    drills: readonly DrillSummary[];
    onOpen: (drillKey: string) => void;
}) {
    const rows = pastDrillRows(drills);
    if (rows.length === 0)
        return (
            <p className="text-text-muted">{DRILL_PAGE_COPY.pastDrillsNone}</p>
        );
    return (
        <ul className="flex flex-col">
            {rows.map((row) => (
                <li
                    key={row.drillKey}
                    className="border-border-light relative flex items-start justify-between gap-3 border-b py-2.5 first:pt-0 last:border-b-0 last:pb-0"
                >
                    <div className="flex min-w-0 flex-col gap-0.5">
                        <button
                            type="button"
                            aria-label={DRILL_PAGE_COPY.openDrill(row.drillKey)}
                            onClick={() => onOpen(row.drillKey)}
                            className="text-text truncate text-start after:absolute after:inset-0"
                        >
                            {row.originalKey}
                        </button>
                        <span className="text-text-muted tabular-nums">
                            <time dateTime={row.startedAt}>
                                {formatLocalTime(row.startedAt)}
                            </time>
                            {row.saved ? ` · ${row.saved}` : null}
                        </span>
                    </div>
                    <Badge variant={VERDICT_VARIANT[row.tone]}>
                        {row.verdict}
                    </Badge>
                </li>
            ))}
        </ul>
    );
}
