import { useMemo } from "react";
import { LiveIndicator } from "@/components/live-indicator";
import { Skeleton, SkeletonLine } from "@/components/ui/skeleton";
import { SHELL_COPY } from "@/lib/constants";
import { useIncidents } from "@/lib/hooks/use-incidents";
import { CircleCheck } from "@/lib/icons";
import { liveStatus } from "@/lib/incidents/live-status";

export function ShellStatus() {
    const incidents = useIncidents();
    const status = useMemo(
        () => (incidents.data ? liveStatus(incidents.data) : null),
        [incidents.data],
    );

    if (incidents.isPending) {
        return (
            <Skeleton label={SHELL_COPY.loading} className="text-stealth-12-5">
                <SkeletonLine width={136} />
            </Skeleton>
        );
    }
    if (!status) return null;

    if (status.liveCount === 0) {
        return (
            <p className="text-stealth-12-5 text-text-muted flex items-center gap-1.5">
                <CircleCheck size={14} className="text-success" />
                {SHELL_COPY.allClear}
            </p>
        );
    }

    return (
        <div
            role="group"
            aria-label={SHELL_COPY.status}
            className="text-stealth-12-5 flex items-center gap-3"
        >
            <LiveIndicator label={SHELL_COPY.live} className="max-md:hidden" />
            <p className="hidden items-baseline gap-1.5 md:flex">
                <span className="text-text-muted">
                    {SHELL_COPY.moneyAtRisk}
                </span>
                <span className="text-text font-medium tabular-nums">
                    {status.moneyAtRisk}
                </span>
            </p>
            <span className="flex md:hidden">
                <span className="sr-only">{SHELL_COPY.moneyAtRisk}</span>
                <LiveIndicator
                    label={status.moneyAtRisk}
                    className="tabular-nums"
                />
            </span>
        </div>
    );
}
