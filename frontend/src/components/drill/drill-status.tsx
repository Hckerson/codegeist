import { LiveIndicator } from "@/components/live-indicator";
import { ProgressBar } from "@/components/ui/progress-bar";
import { DRILL_COPY, INCIDENTS_COPY } from "@/lib/constants";
import { drillProgress } from "@/lib/drill/view-model";
import type { ActionOutput } from "@shared/actions";

export function DrillStatus({
    drill,
    failed,
}: {
    drill: ActionOutput<"getDrill">;
    failed: boolean;
}) {
    const progress = drillProgress(drill);
    return (
        <ProgressBar
            value={Math.min(drill.ticketsArrived, drill.stepCount)}
            max={drill.stepCount}
            segments={drill.stepCount}
            showValue={false}
            error={failed}
            label={
                <span className="flex items-center gap-3">
                    <LiveIndicator label={INCIDENTS_COPY.live} />
                    {progress.text}
                </span>
            }
            description={DRILL_COPY.running}
            getAriaValueText={() => progress.text}
        />
    );
}
