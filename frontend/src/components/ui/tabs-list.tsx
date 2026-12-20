import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { use, useEffect, useRef } from "react";
import {
    revealActiveTab,
    useOverflowEdges,
} from "@/lib/hooks/use-overflow-edges";
import { TabsContext } from "@/lib/tabs-context";
import type { TabsListProps } from "@/lib/types";
import { cn } from "@/lib/utils/cn";

export function TabsList({
    className,
    wrapperClassName,
    children,
    activateOnFocus = false,
    ...rest
}: TabsListProps) {
    const { variant, size } = use(TabsContext);
    const ref = useRef<HTMLDivElement>(null);
    useOverflowEdges(ref);

    useEffect(() => {
        const list = ref.current;
        if (!list) return;
        revealActiveTab(list, false);
        const mo = new MutationObserver(() => {
            const root = list.closest<HTMLElement>("[data-tabs-root]");
            const reduce = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
            ).matches;
            revealActiveTab(list, root?.dataset["nav"] !== "key" && !reduce);
        });
        mo.observe(list, { subtree: true, attributeFilter: ["data-active"] });
        return () => mo.disconnect();
    }, []);

    const underline = variant === "underline";

    return (
        <div
            className={cn(
                "relative min-w-0",
                underline &&
                    "before:bg-border before:pointer-events-none before:absolute before:inset-x-0 before:bottom-0 before:h-px",
                wrapperClassName,
            )}
        >
            <BaseTabs.List
                ref={ref}
                activateOnFocus={activateOnFocus}
                className={cn(
                    "relative flex min-w-0 [scrollbar-width:none] items-center overflow-x-auto overscroll-x-contain [&::-webkit-scrollbar]:hidden",
                    "[mask-image:linear-gradient(to_right,transparent,var(--colors-text)_var(--fade-start,0px),var(--colors-text)_calc(100%-var(--fade-end,0px)),transparent)]",
                    "scroll-px-7",
                    underline
                        ? "gap-1 pointer-coarse:-my-2 pointer-coarse:py-2"
                        : "gap-0.5 pointer-coarse:-my-2 pointer-coarse:py-2",
                    className,
                )}
                {...rest}
            >
                {children}
                <BaseTabs.Indicator
                    className={cn(
                        "pointer-events-none absolute start-0 translate-x-(--active-tab-left)",
                        "duration-demo-240 ease-in-out-quart group-data-[nav=key]/tabs:duration-demo-0 transition-[translate,width]",
                        underline
                            ? cn(
                                  "bg-text bottom-0 z-10 h-0.5 rounded-full",
                                  size === "sm"
                                      ? "ms-1.5 w-[calc(var(--active-tab-width)-12px)]"
                                      : "ms-2 w-[calc(var(--active-tab-width)-16px)]",
                              )
                            : cn(
                                  "bg-background-muted ring-border-light top-(--active-tab-top) -z-10 h-(--active-tab-height) w-(--active-tab-width) ring-1 ring-inset",
                                  size === "sm"
                                      ? "rounded-demo-md"
                                      : "rounded-demo-lg",
                              ),
                    )}
                />
            </BaseTabs.List>
        </div>
    );
}
