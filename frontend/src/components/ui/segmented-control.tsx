import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { motion, useReducedMotion } from "motion/react";
import { createContext, use, useId } from "react";
import type { SegmentedControlItemProps } from "@/lib/types";
import { cn } from "@/lib/utils/cn";
import { spring } from "@/lib/motion";
import { useControllableState } from "@/lib/use-controllable-state";

type Size = "sm" | "md";
type Ctx = { value: string; size: Size; pill: string };
const SegmentedContext = createContext<Ctx>({
    value: "",
    size: "md",
    pill: "",
});

export type SegmentedControlProps = Omit<
    RadioGroup.Props<string>,
    "className" | "value" | "defaultValue" | "onValueChange"
> & {
    value?: string | undefined;
    defaultValue?: string | undefined;
    onValueChange?: ((value: string) => void) | undefined;
    size?: Size | undefined;
    fill?: boolean | undefined;
    className?: string | undefined;
};

export function SegmentedControl({
    value: valueProp,
    defaultValue = "",
    onValueChange,
    size = "md",
    fill = false,
    className,
    ...rest
}: SegmentedControlProps) {
    const [value, setValue] = useControllableState({
        value: valueProp,
        defaultValue,
        onChange: onValueChange,
    });
    const pill = useId();

    return (
        <SegmentedContext value={{ value, size, pill }}>
            <RadioGroup
                value={value}
                onValueChange={(next) => setValue(next as string)}
                data-size={size}
                className={cn(
                    "border-border-light bg-background-alt relative rounded-lg border p-0.5",
                    fill
                        ? "grid w-full auto-cols-fr grid-flow-col"
                        : "inline-flex max-w-full",
                    size === "sm" ? "h-7 rounded-md" : "h-8",
                    className,
                )}
                {...rest}
            />
        </SegmentedContext>
    );
}

export function SegmentedControlItem({
    value,
    icon,
    children,
    disabled,
    className,
    ...rest
}: SegmentedControlItemProps) {
    const { value: selected, size, pill } = use(SegmentedContext);
    const reduce = useReducedMotion();
    const active = selected === value;
    const iconOnly = children == null;

    return (
        <Radio.Root
            value={value}
            disabled={disabled}
            nativeButton
            render={<button type="button" />}
            className={(state) =>
                cn(
                    "group/seg relative flex h-full min-w-0 items-center justify-center outline-none select-none",
                    size === "sm"
                        ? "rounded-[5px] text-xs"
                        : "rounded-md text-xs",
                    iconOnly
                        ? size === "sm"
                            ? "w-6"
                            : "w-7"
                        : size === "sm"
                          ? "px-2"
                          : "px-2.5",
                    "focus-visible:outline-focus focus-visible:outline-1 focus-visible:outline-offset-1 focus-visible:outline-solid",
                    "duration-fast transition-colors",
                    active ? "text-text" : "text-text-muted",
                    state.disabled
                        ? "cursor-not-allowed opacity-50"
                        : !active &&
                              !state.readOnly &&
                              "hover:text-text-secondary",
                    state.disabled || state.readOnly
                        ? "[--press:1]"
                        : "[--press:0.96]",
                    className,
                )
            }
            {...rest}
        >
            {active && (
                <motion.span
                    layoutId={pill}
                    aria-hidden
                    className="border-border bg-background absolute inset-0 border shadow-md"
                    style={{ borderRadius: size === "sm" ? 5 : 6 }}
                    transition={reduce ? { duration: 0 } : spring.snappy}
                />
            )}
            <span
                className={cn(
                    "duration-fast relative flex min-w-0 items-center font-medium transition-[scale] ease-out motion-safe:group-active/seg:scale-(--press)",
                    size === "sm" ? "gap-1" : "gap-1.5",
                    "[&_svg]:size-3.5 [&_svg]:shrink-0",
                )}
            >
                {icon}
                {children != null && (
                    <span className="truncate">{children}</span>
                )}
            </span>
        </Radio.Root>
    );
}
