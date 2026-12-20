import { useEffect, useState } from "react";
import { LiveIndicator } from "@/components/live-indicator";
import { useViewerCount } from "@/lib/hooks/use-viewer-count";
import { usePreviewPlay } from "@/lib/preview-play";
import { cn } from "@/lib/utils/cn";

const SHOW_DROP = 3200;
const SHOW_RESTORE = 2200;

export function LiveIndicatorDemo() {
    const [reconnecting, setReconnecting] = useState(false);
    const play = usePreviewPlay();
    const still = play === false;
    const [viewers, ref] = useViewerCount(1284, reconnecting || still);

    useEffect(() => {
        if (play !== true) return;
        let timer: ReturnType<typeof setTimeout>;
        const cycle = () => {
            timer = setTimeout(() => {
                setReconnecting(true);
                timer = setTimeout(() => {
                    setReconnecting(false);
                    cycle();
                }, SHOW_RESTORE);
            }, SHOW_DROP);
        };
        cycle();
        return () => {
            clearTimeout(timer);
            setReconnecting(false);
        };
    }, [play]);

    return (
        <div className="relative flex flex-col items-center gap-5">
            <LiveIndicator
                ref={ref}
                viewers={viewers}
                reconnecting={reconnecting}
            />
            <span aria-live="polite" className="sr-only">
                {reconnecting ? "Connection lost, reconnecting" : ""}
            </span>
            <button
                type="button"
                aria-pressed={reconnecting}
                onClick={() => setReconnecting((r) => !r)}
                className="text-muted-foreground duration-demo-150 ease-tailwind-out hover:bg-muted hover:text-foreground focus-visible:outline-foreground h-8 touch-manipulation rounded-full px-3 text-sm outline-hidden transition-[scale,color,background-color] select-none focus-visible:outline-2 focus-visible:outline-solid active:scale-[0.96] motion-reduce:transition-[color,background-color]"
            >
                <span className="grid">
                    <span
                        className={cn(
                            "col-start-1 row-start-1",
                            reconnecting && "invisible",
                        )}
                    >
                        Drop connection
                    </span>
                    <span
                        className={cn(
                            "col-start-1 row-start-1",
                            !reconnecting && "invisible",
                        )}
                    >
                        Restore connection
                    </span>
                </span>
            </button>
        </div>
    );
}
