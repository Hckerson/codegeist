import { useReducedMotion } from "motion/react";
import { NumberFlow } from "@/components/ui/number-flow";
import { COUNT_ROLL_MS } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";

const ROLL_EASING = "cubic-bezier(0.16, 1, 0.3, 1)";

export function TabsTabCount({
    count,
    small,
}: {
    count: number;
    small: boolean;
}) {
    const reduce = useReducedMotion();
    const roll = { duration: reduce ? 0 : COUNT_ROLL_MS, easing: ROLL_EASING };
    return (
        <>
            <span
                aria-hidden
                className={cn(
                    "bg-background-muted text-stealth-11 inline-flex min-w-4.5 items-center justify-center rounded-full px-1.5 leading-none font-medium tabular-nums",
                    "text-text-muted duration-demo-150 group-data-active/tab:bg-wash-active group-data-active/tab:text-text-secondary ease-in-out transition-colors",
                    small ? "h-4" : "h-4.5",
                )}
            >
                <NumberFlow
                    value={count}
                    transformTiming={roll}
                    spinTiming={roll}
                    opacityTiming={{
                        duration: reduce ? 150 : 250,
                        easing: "ease-out",
                    }}
                />
            </span>
            <span className="sr-only">({count})</span>
        </>
    );
}
