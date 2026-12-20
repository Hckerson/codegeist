import type { ReactNode } from "react";
import { KEY_VALUE_DEFAULTS, PATTERNS_COPY } from "@/lib/constants";
import { ArrowUpRight } from "@/lib/icons";
import type { KeyValueTruncate } from "@/lib/types";
import { cn } from "@/lib/utils/cn";

const EXTERNAL = /^https?:\/\//;

export function KeyValueValue({
    children,
    empty,
    emptyLabel,
    truncate,
    href,
}: {
    children?: ReactNode | undefined;
    empty: boolean;
    emptyLabel: string;
    truncate: KeyValueTruncate;
    href?: string | undefined;
}) {
    const text = typeof children === "string" ? children : undefined;
    const tail = KEY_VALUE_DEFAULTS.middleTail;
    const value = empty ? (
        <span className="text-text-muted" aria-label={emptyLabel}>
            {PATTERNS_COPY.emptyValue}
        </span>
    ) : truncate === "middle" &&
      text &&
      text.length > KEY_VALUE_DEFAULTS.middleTruncateMin ? (
        <span className="flex min-w-0" title={text}>
            <span className="truncate">{text.slice(0, -tail)}</span>
            <span className="shrink-0">{text.slice(-tail)}</span>
        </span>
    ) : (
        <span
            className={cn(
                "min-w-0",
                truncate === "none"
                    ? "[overflow-wrap:anywhere] break-words"
                    : "truncate",
            )}
            title={truncate === "end" && text ? text : undefined}
        >
            {children}
        </span>
    );

    if (!href || empty) return value;
    const external = EXTERNAL.test(href);
    return (
        <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="group/link rounded-demo-sm decoration-border-dark duration-demo-150 ease-in-out hover:decoration-text-secondary flex min-w-0 items-center gap-0.5 underline underline-offset-[3px] transition-[text-decoration-color]"
        >
            {value}
            {external ? (
                <ArrowUpRight
                    size={12}
                    className="text-text-muted duration-demo-150 ease-tailwind-out shrink-0 transition-transform group-hover/link:translate-x-px group-hover/link:-translate-y-px"
                />
            ) : null}
        </a>
    );
}
