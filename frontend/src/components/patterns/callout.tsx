import { Collapsible } from "@base-ui/react/collapsible";
import type { ComponentProps, ReactNode } from "react";
import { CalloutDetailsRow } from "@/components/patterns/callout-details-row";
import { PATTERNS_COPY } from "@/lib/constants";
import { Alert, Bulb, CircleCheck, Info, Warning } from "@/lib/icons";
import type { CalloutTone } from "@/lib/types";
import { useControllableState } from "@/lib/use-controllable-state";
import { cn } from "@/lib/utils/cn";

const TONES: Record<
    CalloutTone,
    { icon: ReactNode; surface: string; glyph: string }
> = {
    note: {
        icon: <Info />,
        surface: "border-border-light bg-card",
        glyph: "text-text-muted",
    },
    info: {
        icon: <Info />,
        surface: "border-info/20 bg-info-light",
        glyph: "text-info",
    },
    tip: {
        icon: <Bulb />,
        surface: "border-success/20 bg-success-light",
        glyph: "text-success",
    },
    success: {
        icon: <CircleCheck />,
        surface: "border-success/20 bg-success-light",
        glyph: "text-success",
    },
    warning: {
        icon: <Warning />,
        surface: "border-warning/25 bg-warning-light",
        glyph: "text-warning",
    },
    danger: {
        icon: <Alert />,
        surface: "border-error/25 bg-error-light",
        glyph: "text-error",
    },
};

export type CalloutProps = Omit<ComponentProps<"div">, "title"> & {
    tone?: CalloutTone | undefined;
    size?: "sm" | "md" | undefined;
    title?: ReactNode | undefined;
    icon?: ReactNode | false | undefined;
    action?: ReactNode | undefined;
    details?: ReactNode | undefined;
    detailsLabel?: string | undefined;
    hideDetailsLabel?: string | undefined;
    detailsOpen?: boolean | undefined;
    defaultDetailsOpen?: boolean | undefined;
    onDetailsOpenChange?: ((open: boolean) => void) | undefined;
};

export function Callout({
    tone = "note",
    size = "md",
    title,
    icon,
    action,
    details,
    detailsLabel = PATTERNS_COPY.showDetails,
    hideDetailsLabel = PATTERNS_COPY.hideDetails,
    detailsOpen,
    defaultDetailsOpen,
    onDetailsOpenChange,
    className,
    children,
    ...rest
}: CalloutProps) {
    const look = TONES[tone];
    const glyph = icon === false ? null : (icon ?? look.icon);
    const sm = size === "sm";
    const [open, setOpen] = useControllableState({
        value: detailsOpen,
        defaultValue: defaultDetailsOpen ?? false,
        onChange: onDetailsOpenChange,
    });

    return (
        <div
            role="note"
            data-tone={tone}
            data-size={size}
            className={cn(
                "rounded-demo-xl grid grid-cols-[auto_minmax(0,1fr)] border",
                sm
                    ? "text-stealth-12-5 px-2.5 py-2 leading-4.5"
                    : "text-stealth-13 px-3 py-2.5 leading-5",
                look.surface,
                className,
            )}
            {...rest}
        >
            {glyph ? (
                <span
                    className={cn(
                        "col-start-1 grid place-items-center",
                        sm
                            ? "me-2 mt-px size-4 [&_svg]:size-3.5"
                            : "me-2.5 mt-0.5 size-4",
                        look.glyph,
                    )}
                >
                    {glyph}
                </span>
            ) : null}
            <div className="col-start-2 min-w-0">
                <span className="sr-only">
                    {PATTERNS_COPY.calloutTone[tone]}:{" "}
                </span>
                {title != null ? (
                    <p className="tracking-demo-5 text-text font-medium text-pretty">
                        {title}
                    </p>
                ) : null}
                {children != null ? (
                    <div
                        className={cn(
                            "text-text-secondary text-pretty",
                            title != null && "mt-0.5",
                        )}
                    >
                        {children}
                    </div>
                ) : null}
                {details != null ? (
                    <Collapsible.Root open={open} onOpenChange={setOpen}>
                        <Collapsible.Panel
                            hiddenUntilFound
                            className={cn(
                                "duration-demo-240 ease-in-out-quart h-(--collapsible-panel-height) overflow-hidden transition-[height] motion-reduce:transition-none",
                                "data-ending-style:h-0 data-starting-style:h-0 [&[hidden]:not([hidden='until-found'])]:hidden",
                            )}
                        >
                            <div
                                className={cn(
                                    "duration-demo-240 ease-out-expo text-text-secondary pt-2 transition-[opacity,translate]",
                                    "in-data-ending-style:-translate-y-1 in-data-ending-style:opacity-0 in-data-starting-style:-translate-y-1 in-data-starting-style:opacity-0",
                                )}
                            >
                                {details}
                            </div>
                        </Collapsible.Panel>
                        <CalloutDetailsRow
                            action={action}
                            label={detailsLabel}
                            hideLabel={hideDetailsLabel}
                            open={open}
                            sm={sm}
                        />
                    </Collapsible.Root>
                ) : null}
                {details == null && action != null ? (
                    <div
                        className={cn(
                            "-ms-2 flex flex-wrap items-center gap-1",
                            sm ? "mt-1" : "mt-1.5",
                        )}
                    >
                        {action}
                    </div>
                ) : null}
            </div>
        </div>
    );
}
