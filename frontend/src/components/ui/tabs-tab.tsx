import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { use } from "react";
import { TabsTabCount } from "@/components/ui/tabs-tab-count";
import { spring } from "@/lib/motion";
import { TabsContext } from "@/lib/tabs-context";
import type { TabsTabProps } from "@/lib/types";
import { cn } from "@/lib/utils/cn";

export function TabsTab({
    icon,
    count,
    dot = false,
    children,
    className,
    ...rest
}: TabsTabProps) {
    const { variant, size } = use(TabsContext);
    const reduce = useReducedMotion();
    const underline = variant === "underline";
    const sm = size === "sm";

    return (
        <BaseTabs.Tab
            className={cn(
                "group/tab focus-inset relative flex shrink-0 items-center outline-none select-none",
                "touch-manipulation [-webkit-tap-highlight-color:transparent]",
                "tracking-demo-5 text-text-muted duration-demo-150 hover:text-text-secondary data-active:text-text ease-in-out font-medium transition-colors",
                "data-disabled:pointer-events-none data-disabled:opacity-(--opacities-disabled)",
                underline
                    ? sm
                        ? "text-stealth-12-5 h-9 px-1.5"
                        : "text-stealth-13 h-10 px-2"
                    : sm
                      ? "text-stealth-12-5 rounded-demo-md h-7 px-2.5"
                      : "text-stealth-13 rounded-demo-lg h-8 px-3",
                "pointer-coarse:before:absolute pointer-coarse:before:inset-x-0 pointer-coarse:before:-inset-y-2 pointer-coarse:before:content-['']",
                className,
            )}
            {...rest}
        >
            <span
                className={cn(
                    "ease-out-quart duration-demo-150 group-active/tab:duration-demo-75 flex items-center whitespace-nowrap transition-[scale] group-active/tab:scale-[0.97]",
                    sm ? "gap-1.5 [&_svg]:size-3.5" : "gap-2 [&_svg]:size-4",
                    underline && "rounded-demo-md -mx-1 px-1",
                )}
            >
                {icon && (
                    <span className="text-text-muted duration-demo-150 group-hover/tab:text-text-secondary group-data-active/tab:text-text-secondary ease-in-out -ms-0.5 grid shrink-0 place-items-center transition-colors">
                        {icon}
                    </span>
                )}
                {children}
                {count !== undefined && (
                    <TabsTabCount count={count} small={sm} />
                )}
                <AnimatePresence initial={false}>
                    {dot && (
                        <motion.span
                            key="dot"
                            aria-hidden
                            className="bg-text-secondary size-1.5 shrink-0 rounded-full"
                            initial={
                                reduce
                                    ? { opacity: 0 }
                                    : { opacity: 0, scale: 0 }
                            }
                            animate={{ opacity: 1, scale: 1 }}
                            exit={
                                reduce
                                    ? { opacity: 0 }
                                    : {
                                          opacity: 0,
                                          scale: 0,
                                          transition: {
                                              duration: 0.12,
                                          },
                                      }
                            }
                            transition={
                                reduce ? { duration: 0.15 } : spring.pop
                            }
                        />
                    )}
                </AnimatePresence>
                {dot && <span className="sr-only">, updated</span>}
            </span>
        </BaseTabs.Tab>
    );
}
