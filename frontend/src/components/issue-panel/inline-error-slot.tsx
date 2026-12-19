import { Button } from "@/components/ui/button";
import { COMMON_COPY } from "@/lib/constants";

export function InlineErrorSlot({
    message,
    onRetry,
}: {
    message: string;
    onRetry?: (() => void) | undefined;
}) {
    return (
        <div
            data-slot="inline-error"
            role="alert"
            className="border-error bg-error-light text-text flex flex-wrap items-center justify-between gap-2 rounded-md border px-3 py-2 text-sm"
        >
            <p className="min-w-0">{message}</p>
            {onRetry ? (
                <Button variant="outline" size="sm" onClick={onRetry}>
                    {COMMON_COPY.retry}
                </Button>
            ) : null}
        </div>
    );
}
