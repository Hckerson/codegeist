import type { ComponentProps, CSSProperties } from "react";
import { KEY_VALUE_DEFAULTS } from "@/lib/constants";
import { KeyValueListContext } from "@/lib/key-value-context";
import { cn } from "@/lib/utils/cn";

export type KeyValueListProps = ComponentProps<"dl"> & {
    divided?: boolean | undefined;
    labelWidth?: number | undefined;
};

export function KeyValueList({
    divided = true,
    labelWidth = KEY_VALUE_DEFAULTS.labelWidth,
    className,
    style,
    children,
    ...rest
}: KeyValueListProps) {
    return (
        <KeyValueListContext.Provider value={{ divided }}>
            <dl
                style={
                    {
                        "--kv-label": `${labelWidth}px`,
                        ...style,
                    } as CSSProperties
                }
                className={cn(
                    "text-stealth-13 @container flex w-full min-w-0 flex-col",
                    className,
                )}
                {...rest}
            >
                {children}
            </dl>
        </KeyValueListContext.Provider>
    );
}
