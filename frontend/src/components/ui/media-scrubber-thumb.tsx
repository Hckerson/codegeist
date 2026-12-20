import { Slider } from "@base-ui/react/slider";
import { cn } from "@/lib/utils/cn";

export function MediaScrubberThumb({
    label,
    valueText,
    disabled,
    onKeyDown,
    onKeyboardChange,
}: {
    label: string;
    valueText: (value: number) => string;
    disabled: boolean;
    onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
    onKeyboardChange: (keyboard: boolean) => void;
}) {
    return (
        <Slider.Thumb
            aria-label={label}
            getAriaValueText={(_, v) => valueText(v)}
            onKeyDown={onKeyDown}
            onFocus={(e) =>
                onKeyboardChange(e.currentTarget.matches(":focus-visible"))
            }
            onBlur={() => onKeyboardChange(false)}
            className={cn(
                "bg-text shadow-soft size-3 rounded-full",
                "duration-demo-150 ease-out-quart scale-0 transition-[scale] motion-reduce:transition-none",
                "group-hover/scrub:scale-100 has-[:focus-visible]:scale-100 [@media(hover:none)]:scale-100",
                "group-data-[scrubbing]/scrub:scale-[1.25] motion-reduce:group-data-[scrubbing]/scrub:scale-100",
                "has-[:focus-visible]:outline-focus has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-solid",
                disabled && "hidden",
            )}
        />
    );
}
