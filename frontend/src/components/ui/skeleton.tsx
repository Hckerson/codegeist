import { SkeletonContext } from "@/lib/skeleton-context";
import type {
    SkeletonAnimation,
    SkeletonBlockProps,
    SkeletonCircleProps,
    SkeletonLineProps,
} from "@/lib/types";
import { cn } from "@/lib/utils/cn";
import { cssLength } from "@/lib/utils/skeleton";

export type SkeletonProps = React.ComponentProps<"div"> & {
    animation?: SkeletonAnimation | undefined;
    label?: string | undefined;
};

export function Skeleton({
    animation = "shimmer",
    label = "Loading",
    className,
    children,
    ...rest
}: SkeletonProps) {
    return (
        <SkeletonContext.Provider value={{ animation }}>
            <div
                aria-busy="true"
                data-animation={animation}
                className={cn("stealth-skeleton", className)}
                {...rest}
            >
                <span className="sr-only">{label}</span>
                <div aria-hidden className="contents">
                    {children}
                </div>
            </div>
        </SkeletonContext.Provider>
    );
}

export function SkeletonLine({
    lines = 1,
    width,
    className,
    style,
    ...rest
}: SkeletonLineProps) {
    const one = (w: string | undefined, key?: number) => (
        <span
            key={key}
            className="flex h-[1lh] items-center"
            style={{ width: w }}
        >
            <span className="stealth-bone h-[0.72em] w-full rounded-[3px]" />
        </span>
    );
    if (lines <= 1)
        return (
            <span
                className={cn("block max-w-full", className)}
                style={{ width: cssLength(width), ...style }}
                {...rest}
            >
                {one("100%")}
            </span>
        );
    return (
        <span
            className={cn("flex w-full flex-col", className)}
            style={style}
            {...rest}
        >
            {Array.from({ length: lines }, (_, i) =>
                one(
                    i === lines - 1
                        ? (cssLength(width) ?? "62%")
                        : `${[100, 96, 98, 93][i % 4]}%`,
                    i,
                ),
            )}
        </span>
    );
}

export function SkeletonCircle({
    size = 32,
    className,
    style,
    ...rest
}: SkeletonCircleProps) {
    return (
        <span
            className={cn("stealth-bone stealth-circle", className)}
            style={{ width: size, height: size, ...style }}
            {...rest}
        />
    );
}

export function SkeletonBlock({ className, ...rest }: SkeletonBlockProps) {
    return (
        <span
            className={cn("stealth-bone stealth-block", className)}
            {...rest}
        />
    );
}
