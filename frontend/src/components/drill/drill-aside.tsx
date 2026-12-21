import { PastDrillsList } from "@/components/drill/past-drills-list";
import { ScoringGuide } from "@/components/drill/scoring-guide";
import { AsideSection } from "@/components/patterns/aside-section";
import { Skeleton, SkeletonLine } from "@/components/ui/skeleton";
import { DRILL_PAGE_COPY } from "@/lib/constants";
import { useDrills } from "@/lib/hooks/use-drill";

const SKELETON_LINES = 3;

export function DrillAside({ onOpen }: { onOpen: (drillKey: string) => void }) {
    const drills = useDrills();

    return (
        <>
            <AsideSection title={DRILL_PAGE_COPY.pastDrills}>
                {drills.data ? (
                    <PastDrillsList drills={drills.data} onOpen={onOpen} />
                ) : drills.isError ? (
                    <p className="text-text-muted">
                        {DRILL_PAGE_COPY.pastDrillsError}
                    </p>
                ) : (
                    <Skeleton label={DRILL_PAGE_COPY.pastDrills}>
                        <SkeletonLine lines={SKELETON_LINES} />
                    </Skeleton>
                )}
            </AsideSection>
            <AsideSection title={DRILL_PAGE_COPY.howScoring}>
                <ScoringGuide />
            </AsideSection>
        </>
    );
}
