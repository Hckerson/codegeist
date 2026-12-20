import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { TabsContext } from "@/lib/tabs-context";
import type { TabsProps } from "@/lib/types";
import { cn } from "@/lib/utils/cn";

export function Tabs({
    variant = "underline",
    size = "md",
    className,
    onKeyDownCapture,
    onPointerDownCapture,
    ...rest
}: TabsProps) {
    return (
        <TabsContext value={{ variant, size }}>
            <BaseTabs.Root
                data-tabs-root=""
                data-variant={variant}
                data-size={size}
                onKeyDownCapture={(e) => {
                    e.currentTarget.dataset["nav"] = "key";
                    onKeyDownCapture?.(e);
                }}
                onPointerDownCapture={(e) => {
                    e.currentTarget.dataset["nav"] = "pointer";
                    onPointerDownCapture?.(e);
                }}
                className={cn("group/tabs flex min-w-0 flex-col", className)}
                {...rest}
            />
        </TabsContext>
    );
}
