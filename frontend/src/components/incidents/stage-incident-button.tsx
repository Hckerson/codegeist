import { Button } from "@/components/ui/button";
import { INCIDENTS_PAGE_COPY } from "@/lib/constants";

export function StageIncidentButton({ onStage }: { onStage: () => void }) {
    return (
        <Button size="sm" onClick={onStage}>
            {INCIDENTS_PAGE_COPY.stageIncident}
        </Button>
    );
}
