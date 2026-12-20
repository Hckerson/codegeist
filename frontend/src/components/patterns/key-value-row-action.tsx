import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

export function KeyValueRowAction({
    className,
    ...rest
}: ComponentProps<"button">) {
    return (
        <button
            type="button"
            className={cn(
                "rounded-demo-md text-text-muted relative grid size-6 place-items-center",
                "duration-demo-150 ease-in-out opacity-0 transition-[opacity,background-color,color,scale] group-hover/kv:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100",
                "hover:bg-wash-hover hover:text-text active:duration-demo-75 active:scale-[0.9]",
                "before:absolute before:-inset-2.5 before:content-[''] pointer-fine:before:hidden",
                className,
            )}
            {...rest}
        />
    );
}
