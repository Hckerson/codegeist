import { Slider } from "@base-ui/react/slider";
import { useRef, useState } from "react";
import { MediaScrubberSegment } from "@/components/ui/media-scrubber-segment";
import { MediaScrubberThumb } from "@/components/ui/media-scrubber-thumb";
import { MediaScrubberTip } from "@/components/ui/media-scrubber-tip";
import type { MediaChapter } from "@/lib/types";
import { cn } from "@/lib/utils/cn";
import { ensureFocusVisible } from "@/lib/utils/focus";
import {
    bufferedRanges,
    chapterAt as segmentAt,
    chapterSegments,
    clamp,
    seekTarget,
    spokenTime,
    tipOffset,
} from "@/lib/utils/media-time";
import { useControllableState } from "@/lib/use-controllable-state";

export type MediaScrubberProps = Omit<
    React.ComponentProps<"div">,
    "defaultValue" | "onChange" | "children"
> & {
    value?: number | undefined;
    defaultValue?: number | undefined;
    onValueChange?: ((time: number) => void) | undefined;
    onValueCommitted?: ((time: number) => void) | undefined;
    duration: number;
    buffered?: number | Array<[number, number]> | undefined;
    chapters?: MediaChapter[] | undefined;
    keyStep?: number | undefined;
    largeKeyStep?: number | undefined;
    disabled?: boolean | undefined;
    "aria-label"?: string | undefined;
};

export function MediaScrubber({
    value: valueProp,
    defaultValue = 0,
    onValueChange,
    onValueCommitted,
    duration,
    buffered,
    chapters,
    keyStep = 5,
    largeKeyStep = 10,
    disabled: disabledProp = false,
    className,
    "aria-label": ariaLabel = "Seek",
    ...rest
}: MediaScrubberProps) {
    const [value, setValue] = useControllableState({
        value: valueProp,
        defaultValue,
        onChange: onValueChange,
    });
    const ready = Number.isFinite(duration) && duration > 0;
    const disabled = disabledProp || !ready;
    const max = ready ? duration : 1;

    const [scrub, setScrub] = useState<number | null>(null);
    const [hover, setHover] = useState<{ time: number } | null>(null);
    const [keyboard, setKeyboard] = useState(false);
    const trackRef = useRef<HTMLDivElement>(null);
    const tipRef = useRef<HTMLDivElement>(null);

    const time = clamp(scrub ?? value, 0, max);
    const pct = (t: number) => (clamp(t, 0, max) / max) * 100;

    const segments = chapterSegments(chapters, max);
    const chapterAt = (t: number) => segmentAt(segments, t);
    const ranges = bufferedRanges(buffered);

    const tipTime = scrub ?? (keyboard ? time : (hover?.time ?? null));
    const tipOpen = !disabled && tipTime !== null;
    const tipChapter =
        tipTime !== null && chapters?.length ? chapterAt(tipTime).title : null;
    const hoveredChapter =
        hover && chapters?.length ? chapterAt(hover.time) : null;

    const placeTip = (t: number) => {
        const track = trackRef.current;
        if (!track) return 0;
        return tipOffset(pct(t), track.clientWidth, tipRef.current?.offsetWidth);
    };
    const [tipX, setTipX] = useState(0);

    const onPointerMove = (e: React.PointerEvent) => {
        if (disabled || e.pointerType === "touch") return;
        const rect = trackRef.current?.getBoundingClientRect();
        if (!rect) return;
        const t = clamp((e.clientX - rect.left) / rect.width, 0, 1) * max;
        setHover({ time: t });
        setKeyboard(false);
        if (scrub === null) setTipX(placeTip(t));
    };

    const set = (t: number, commit: boolean) => {
        const next = clamp(t, 0, max);
        setValue(next);
        if (commit) onValueCommitted?.(next);
    };

    const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (disabled) return;
        const next = seekTarget(e, time, max, keyStep, largeKeyStep);
        if (next === null) return;
        e.preventDefault();
        ensureFocusVisible(e.currentTarget);
        setKeyboard(true);
        set(next, true);
        setTipX(placeTip(clamp(next, 0, max)));
    };

    return (
        <Slider.Root
            value={time}
            min={0}
            max={max}
            step={0.01}
            disabled={disabled}
            onValueChange={(v, details) => {
                if (details.reason === "keyboard") return;
                const t = v as number;
                setScrub(t);
                setKeyboard(false);
                setTipX(placeTip(t));
                onValueChange?.(t);
            }}
            onValueCommitted={(v, details) => {
                if (details.reason === "keyboard") return;
                setScrub(null);
                set(v as number, true);
            }}
            data-scrubbing={scrub !== null || undefined}
            className={cn(
                "group/scrub relative w-full touch-none select-none",
                disabled && "opacity-50",
                className,
            )}
            {...rest}
        >
            <Slider.Control
                onPointerMove={onPointerMove}
                onPointerLeave={() => setHover(null)}
                className={cn(
                    "relative flex h-5 w-full items-center [@media(pointer:coarse)]:h-11",
                    !disabled && "cursor-pointer",
                )}
            >
                <Slider.Track ref={trackRef} className="relative h-1.5 w-full">
                    {segments.map((s, i) => (
                        <MediaScrubberSegment
                            key={s.start}
                            segment={s}
                            index={i}
                            count={segments.length}
                            active={
                                hoveredChapter?.start === s.start ||
                                (scrub !== null &&
                                    chapterAt(scrub).start === s.start)
                            }
                            pct={pct}
                            ranges={ranges}
                            hoverTime={
                                scrub === null ? (hover?.time ?? null) : null
                            }
                            time={time}
                        />
                    ))}

                    <MediaScrubberThumb
                        label={ariaLabel}
                        valueText={(v) => {
                            const c = chapters?.length
                                ? chapterAt(v).title
                                : "";
                            return `${spokenTime(v)} of ${spokenTime(max)}${c ? `, ${c}` : ""}`;
                        }}
                        disabled={disabled}
                        onKeyDown={onKeyDown}
                        onKeyboardChange={setKeyboard}
                    />
                </Slider.Track>
            </Slider.Control>

            <MediaScrubberTip
                ref={tipRef}
                x={tipX}
                open={tipOpen}
                chapter={tipChapter}
                time={tipTime ?? 0}
                long={max >= 3600}
            />
        </Slider.Root>
    );
}
