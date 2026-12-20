import { PATTERNS_COPY } from "@/lib/constants";
import { Loader } from "@/lib/icons";
import { cn } from "@/lib/utils/cn";

export function TimelineShowOlder({
    onLoadMore,
    loadingMore = false,
}: {
    onLoadMore?: (() => void) | undefined;
    loadingMore?: boolean | undefined;
}) {
    return (
        <div className="relative flex items-center ps-9 pt-1">
            <span
                aria-hidden
                className="absolute start-[11.5px] top-0 h-full w-px bg-[linear-gradient(var(--colors-border)_50%,transparent_50%)] bg-[length:1px_4px]"
            />
            <button
                type="button"
                onClick={onLoadMore}
                aria-busy={loadingMore || undefined}
                className={cn(
                    "rounded-demo-md text-stealth-12 text-text-secondary relative -ms-2 inline-flex h-7 items-center gap-1.5 px-2 font-medium select-none",
                    "duration-demo-150 ease-tailwind-out hover:bg-wash-hover hover:text-text active:duration-demo-75 transition-[background-color,color,scale] active:scale-[0.97]",
                    loadingMore && "pointer-events-none",
                )}
            >
                <span
                    className={cn(
                        "duration-demo-150 ease-in-out transition-opacity",
                        loadingMore && "opacity-0",
                    )}
                >
                    {PATTERNS_COPY.showOlder}
                </span>
                {loadingMore ? (
                    <span className="absolute inset-0 grid place-items-center">
                        <Loader size={14} className="animate-spin-slow" />
                        <span className="sr-only">
                            {PATTERNS_COPY.loadingOlder}
                        </span>
                    </span>
                ) : null}
            </button>
        </div>
    );
}
