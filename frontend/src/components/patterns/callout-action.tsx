import type { ComponentProps } from "react";
import { ArrowRight } from "@/lib/icons";
import { cn } from "@/lib/utils/cn";

export type CalloutActionProps =
    | (Omit<ComponentProps<"button">, "type"> & { href?: undefined })
    | (ComponentProps<"a"> & { href: string });

export function CalloutAction({
    className,
    children,
    ...rest
}: CalloutActionProps) {
    const classes = cn(
        "group/action rounded-demo-md text-stealth-12-5 leading-[inherit] text-text inline-flex h-7 shrink-0 items-center gap-1 px-2 font-medium",
        "duration-demo-150 ease-tailwind-out hover:bg-wash-hover active:duration-demo-75 transition-[background-color,scale] active:scale-[0.97]",
        className,
    );
    const inner = (
        <>
            {children}
            <ArrowRight
                size={14}
                className="duration-demo-200 ease-out-expo text-text-muted group-hover/action:text-text transition-[translate,color] group-hover/action:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover/action:-translate-x-0.5"
            />
        </>
    );
    if (rest.href !== undefined)
        return (
            <a className={classes} {...(rest as ComponentProps<"a">)}>
                {inner}
            </a>
        );
    return (
        <button
            type="button"
            className={classes}
            {...(rest as ComponentProps<"button">)}
        >
            {inner}
        </button>
    );
}
