import { NumberFlow } from "@/components/ui/number-flow";
import { cn } from "@/lib/utils/cn";

export function ErrorStateAttempts({
    n,
    block,
}: {
    n: number;
    block?: boolean | undefined;
}) {
    return (
        <span
            className={cn(
                "tabular-nums",
                block ? "" : "text-text-muted ms-1.5",
            )}
        >
            {block ? "Still failing · attempt " : "· attempt "}
            <NumberFlow value={n} />
        </span>
    );
}
