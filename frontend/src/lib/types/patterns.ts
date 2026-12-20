import type { HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";

export type ActivityTone =
    "neutral" | "success" | "warning" | "danger" | "info";

export type ActivityActor = { name: string; avatarSrc?: string | undefined };

export type ActivityEvent = {
    id: string;
    date: Date | string | number;
    title: ReactNode;
    description?: ReactNode | undefined;
    details?: ReactNode | undefined;
    icon?: ReactNode | undefined;
    actor?: ActivityActor | undefined;
    tone?: ActivityTone | undefined;
};

export type ActivityGroup = {
    key: string;
    label: string;
    items: (ActivityEvent & { at: Date })[];
};

export type ActivityHistory = { ids: Set<string>; newest: number };

export type ActivityEnter = Pick<
    HTMLMotionProps<"li">,
    "initial" | "animate" | "transition"
>;

export type CalloutTone =
    "note" | "info" | "tip" | "success" | "warning" | "danger";

export type KeyValueTruncate = "end" | "middle" | "none";

export type KeyValueFlashTone = "copied" | "saved";

export type UnreadDividerAfterSeen = "collapse" | "dim" | "keep";
