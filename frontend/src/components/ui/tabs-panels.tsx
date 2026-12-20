import { useEffect, useRef } from "react";
import { TABS_HEIGHT_SETTLE_MS } from "@/lib/constants";
import type { TabsPanelsProps } from "@/lib/types";
import { cn } from "@/lib/utils/cn";

export function TabsPanels({
    animateHeight = true,
    className,
    children,
    style,
    ...rest
}: TabsPanelsProps) {
    const outer = useRef<HTMLDivElement>(null);
    const inner = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const o = outer.current;
        const i = inner.current;
        if (!animateHeight || !o || !i) return;
        let first = true;
        let settle = 0;
        const ro = new ResizeObserver(() => {
            const h = i.offsetHeight;
            const root = o.closest<HTMLElement>("[data-tabs-root]");
            if (first || root?.dataset["nav"] === "key") {
                o.style.transitionDuration = "0ms";
                first = false;
            } else {
                o.style.transitionDuration = "";
                o.style.overflow = "clip";
                window.clearTimeout(settle);
                settle = window.setTimeout(
                    () => (o.style.overflow = ""),
                    TABS_HEIGHT_SETTLE_MS,
                );
            }
            o.style.height = `${h}px`;
        });
        ro.observe(i);
        return () => {
            ro.disconnect();
            window.clearTimeout(settle);
        };
    }, [animateHeight]);

    return (
        <div
            ref={outer}
            className={cn(
                "duration-demo-260 ease-in-out-quart relative box-content transition-[height]",
                className,
            )}
            style={style}
            {...rest}
        >
            <div ref={inner} className="grid grid-cols-1">
                {children}
            </div>
        </div>
    );
}
