import { Button } from "@/components/ui/button";
import { DRILL_COPY } from "@/lib/constants";

export function StartDrillButton({
    selected,
    pending,
    onStart,
}: {
    selected: string | null;
    pending: boolean;
    onStart: (incidentKey: string) => void;
}) {
    return (
        <Button
            size="sm"
            disabled={pending || selected === null}
            onClick={() => {
                if (selected) onStart(selected);
            }}
        >
            {pending ? DRILL_COPY.starting : DRILL_COPY.start}
        </Button>
    );
}
