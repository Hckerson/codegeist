import type { Progress } from "@base-ui/react/progress";
import type { Radio } from "@base-ui/react/radio";
import type { RadioGroup } from "@base-ui/react/radio-group";
import type { Format } from "@number-flow/react";
import type { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type { ComponentProps, ReactNode } from "react";

export type CopyState = "idle" | "copied" | "failed";

export type CopyValue = string | (() => string | Promise<string>);

export type EmptyStateVariant =
    "default" | "first-use" | "no-results" | "inbox-zero";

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

export type UsageBar = UsageSegment & {
    i: number;
    width: number;
    start: number;
};

export type TabsVariant = "underline" | "pill";

export type TabsSize = "sm" | "md";

export type TabsProps = Omit<
    BaseTabs.Root.Props,
    "className" | "orientation"
> & {
    variant?: TabsVariant | undefined;
    size?: TabsSize | undefined;
    className?: string | undefined;
};

export type TabsListProps = Omit<BaseTabs.List.Props, "className"> & {
    className?: string | undefined;
    wrapperClassName?: string | undefined;
};

export type TabsTabProps = Omit<
    BaseTabs.Tab.Props,
    "className" | "children"
> & {
    className?: string | undefined;
    children?: ReactNode | undefined;
    icon?: ReactNode | undefined;
    count?: number | undefined;
    dot?: boolean | undefined;
};

export type TabsPanelsProps = ComponentProps<"div"> & {
    animateHeight?: boolean | undefined;
};

export type TabsPanelProps = Omit<BaseTabs.Panel.Props, "className"> & {
    className?: string | undefined;
};

export type RadioCardGroupProps = Omit<
    RadioGroup.Props<string>,
    "className" | "value" | "defaultValue" | "onValueChange"
> & {
    value?: string | undefined;
    defaultValue?: string | undefined;
    onValueChange?: ((value: string) => void) | undefined;
    className?: string | undefined;
};

export type RadioCardProps = Omit<
    Radio.Root.Props<string>,
    "className" | "children" | "render" | "title" | "nativeButton"
> & {
    value: string;
    title: ReactNode;
    description?: ReactNode | undefined;
    badge?: ReactNode | undefined;
    aside?: ReactNode | undefined;
    className?: string | undefined;
};

export type ProgressBarSize = "sm" | "md" | "lg";

export type ProgressBarState =
    "error" | "paused" | "complete" | "indeterminate" | "progressing";

export type ProgressBarProps = Omit<ComponentProps<"div">, "children"> & {
    value: number | null;
    min?: number | undefined;
    max?: number | undefined;
    label?: ReactNode | undefined;
    description?: ReactNode | undefined;
    showValue?: boolean | undefined;
    buffer?: number | undefined;
    segments?: number | undefined;
    size?: ProgressBarSize | undefined;
    error?: boolean | undefined;
    paused?: boolean | undefined;
    format?: Format | undefined;
    locale?: Intl.LocalesArgument | undefined;
    getAriaValueText?: Progress.Root.Props["getAriaValueText"] | undefined;
};

export type DeltaTrend = "up" | "down" | "flat" | "none";

export type DeltaTone = "good" | "bad" | "neutral";

export type DeltaBadgeProps = Omit<ComponentProps<"span">, "children"> & {
    value: number | null | undefined;
    unit?: "percent" | "number" | undefined;
    decimals?: number | undefined;
    format?: Format | undefined;
    inverse?: boolean | undefined;
    tone?: DeltaTone | undefined;
    variant?: "soft" | "plain" | undefined;
    size?: "sm" | "md" | undefined;
    locale?: string | undefined;
    emptyLabel?: string | undefined;
    flatLabel?: string | undefined;
};
