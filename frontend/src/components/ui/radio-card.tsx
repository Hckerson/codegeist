import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { motion, useReducedMotion } from "motion/react";
import { createContext, use, useId } from "react";
import { RADIO_CARD_RADIUS_PX } from "@/lib/constants";
import { ease, spring } from "@/lib/motion";
import type { RadioCardGroupProps, RadioCardProps } from "@/lib/types";
import { useControllableState } from "@/lib/use-controllable-state";
import { cn } from "@/lib/utils/cn";

const CardsContext = createContext<{
    value: string;
    ring: string;
    invalid: boolean;
}>({ value: "", ring: "", invalid: false });

export function RadioCardGroup({
    value: valueProp,
    defaultValue = "",
    onValueChange,
    className,
    ...rest
}: RadioCardGroupProps) {
    const [value, setValue] = useControllableState({
        value: valueProp,
        defaultValue,
        onChange: onValueChange,
    });
    const ring = useId();
    const flag = rest["aria-invalid"];
    const invalid = flag === true || flag === "true";

    return (
        <CardsContext value={{ value, ring, invalid }}>
            <RadioGroup
                value={value}
                onValueChange={(next) => setValue(next as string)}
                className={cn("grid gap-2", className)}
                {...rest}
            />
        </CardsContext>
    );
}

export function RadioCard({
    value,
    title,
    description,
    badge,
    aside,
    disabled,
    className,
    ...rest
}: RadioCardProps) {
    const { value: selected, ring, invalid } = use(CardsContext);
    const reduce = useReducedMotion();
    const checked = selected === value;
    const titleId = useId();
    const descriptionId = useId();

    return (
        <Radio.Root
            value={value}
            disabled={disabled}
            nativeButton={false}
            render={<div />}
            aria-labelledby={titleId}
            aria-describedby={description != null ? descriptionId : undefined}
            className={(state) =>
                cn(
                    "group/card text-stealth-13 rounded-demo-xl relative flex min-w-0 items-start gap-3 border p-3.5 text-start outline-none select-none",
                    "duration-demo-150 ease-out-expo transition-[background-color,border-color,scale]",
                    checked
                        ? "bg-wash-hover border-transparent"
                        : invalid
                          ? "border-error bg-background"
                          : "border-border bg-background",
                    state.disabled
                        ? "cursor-not-allowed opacity-50"
                        : !state.readOnly &&
                              cn(
                                  "active:duration-demo-100 motion-safe:active:scale-[0.99]",
                                  !checked &&
                                      "hover:border-border-dark hover:[&_[data-ring]]:border-text-muted",
                              ),
                    className,
                )
            }
            {...rest}
        >
            {checked && (
                <motion.span
                    layoutId={ring}
                    aria-hidden
                    className="border-text pointer-events-none absolute -inset-px border"
                    style={{ borderRadius: RADIO_CARD_RADIUS_PX }}
                    transition={reduce ? { duration: 0 } : spring.snappy}
                />
            )}

            <span className="flex h-5 shrink-0 items-center">
                <span
                    aria-hidden
                    data-ring
                    className={cn(
                        "duration-demo-150 ease-in-out grid size-4 place-items-center rounded-full border transition-[background-color,border-color]",
                        checked
                            ? "border-text bg-text"
                            : "border-border-dark bg-background",
                    )}
                >
                    <motion.span
                        className="bg-background-muted block size-1.5 rounded-full"
                        initial={false}
                        animate={
                            checked
                                ? { scale: 1, opacity: 1 }
                                : { scale: 0.2, opacity: 0 }
                        }
                        transition={
                            reduce
                                ? {
                                      opacity: { duration: 0.12 },
                                      scale: { duration: 0 },
                                  }
                                : checked
                                  ? {
                                        ...spring.pop,
                                        opacity: { duration: 0.08 },
                                    }
                                  : { duration: 0.1, ease: ease.in }
                        }
                    />
                </span>
            </span>

            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="flex min-w-0 items-center gap-1.5">
                    <span
                        id={titleId}
                        className="text-stealth-13 tracking-demo-5 text-text truncate leading-5 font-medium"
                    >
                        {title}
                    </span>
                    {badge != null && (
                        <span className="border-border text-stealth-2xs text-text-secondary shrink-0 rounded-full border px-1.5 leading-4">
                            {badge}
                        </span>
                    )}
                </span>
                {description != null && (
                    <span
                        id={descriptionId}
                        className="text-stealth-12-5 text-text-muted leading-4.5"
                    >
                        {description}
                    </span>
                )}
            </span>

            {aside != null && (
                <span className="shrink-0 text-end">{aside}</span>
            )}
        </Radio.Root>
    );
}
