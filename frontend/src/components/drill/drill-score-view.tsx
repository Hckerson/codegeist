import { DrillComparison } from "@/components/drill/drill-comparison";
import { DrillScoreHeadline } from "@/components/drill/drill-score-headline";
import type { DrillScore } from "@/lib/types/drill";

export function DrillScoreView({ score }: { score: DrillScore }) {
    return (
        <div className="flex flex-col gap-6">
            <DrillScoreHeadline score={score} />
            <div className="overflow-x-auto">
                <DrillComparison score={score} />
            </div>
        </div>
    );
}
