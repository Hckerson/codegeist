import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type { TabsPanelProps } from "@/lib/types";
import { cn } from "@/lib/utils/cn";

export function TabsPanel({ className, ...rest }: TabsPanelProps) {
    return (
        <BaseTabs.Panel
            className={cn(
                "rounded-demo-md col-start-1 row-start-1 min-w-0 outline-none",
                "duration-demo-220 ease-out-expo transition-[opacity,translate]",
                "data-starting-style:opacity-0 data-starting-style:data-[activation-direction=left]:-translate-x-2 data-starting-style:data-[activation-direction=right]:translate-x-2",
                "data-ending-style:duration-demo-120 data-ending-style:ease-out-quart data-ending-style:pointer-events-none data-ending-style:absolute data-ending-style:inset-x-0 data-ending-style:top-0 data-ending-style:opacity-0",
                "group-data-[nav=key]/tabs:duration-demo-0",
                className,
            )}
            {...rest}
        />
    );
}
