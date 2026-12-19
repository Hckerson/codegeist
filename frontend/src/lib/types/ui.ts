import type { Radio } from "@base-ui/react/radio";
import type { ComponentProps, ReactNode } from "react";

export type CopyState = "idle" | "copied" | "failed";

export type CopyValue = string | (() => string | Promise<string>);

export type EmptyStateVariant =
    | "default"
    | "first-use"
    | "no-results"
    | "inbox-zero";

export type ErrorStateTone = "danger" | "warning";

export type MediaChapter = { start: number; title: string };

export type MediaSegment = MediaChapter & { end: number };

export type SegmentedControlItemProps = Omit<
    Radio.Root.Props<string>,
    "className" | "children" | "render" | "nativeButton"
> & {
    value: string;
    icon?: ReactNode | undefined;
    children?: ReactNode | undefined;
    className?: string | undefined;
};

export type SkeletonAnimation = "shimmer" | "pulse" | "static";

export type SkeletonLineProps = Omit<ComponentProps<"span">, "children"> & {
    lines?: number | undefined;
    width?: string | number | undefined;
};

export type SkeletonCircleProps = Omit<ComponentProps<"span">, "children"> & {
    size?: number | undefined;
};

export type SkeletonBlockProps = Omit<ComponentProps<"span">, "children">;

export type UsageSegment = { label: string; value: number };

export type UsageState = "ok" | "warning" | "over";

export type UsageBar = UsageSegment & { i: number; width: number; start: number };
