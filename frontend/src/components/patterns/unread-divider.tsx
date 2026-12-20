import { motion } from "motion/react";
import { useEffect, useRef, type ComponentProps } from "react";
import { UnreadDividerLine } from "@/components/patterns/unread-divider-line";
import { NumberFlow } from "@/components/ui/number-flow";
import { PATTERNS_COPY, UNREAD_DIVIDER_DEFAULTS } from "@/lib/constants";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { useSeen } from "@/lib/hooks/use-seen";
import { ease } from "@/lib/motion";
import type { UnreadDividerAfterSeen } from "@/lib/types";
import { useControllableState } from "@/lib/use-controllable-state";
import { cn } from "@/lib/utils/cn";
import { scrollParent } from "@/lib/utils/scroll-parent";

export type UnreadDividerProps = Omit<ComponentProps<"div">, "children"> & {
    count?: number | undefined;
    label?: string | ((count: number | undefined) => string) | undefined;
    seen?: boolean | undefined;
    defaultSeen?: boolean | undefined;
    onSeenChange?: ((seen: boolean) => void) | undefined;
    seenDelay?: number | undefined;
    afterSeen?: UnreadDividerAfterSeen | undefined;
    scrollOnMount?: boolean | undefined;
};

const defaultLabel = (count?: number) =>
    count === undefined
        ? PATTERNS_COPY.newMessages
        : count === 1
          ? PATTERNS_COPY.newMessage
          : PATTERNS_COPY.newMessagesCounted;

const STILL = { duration: 0 };

export function UnreadDivider({
    count,
    label = defaultLabel,
    seen: seenProp,
    defaultSeen = false,
    onSeenChange,
    seenDelay = UNREAD_DIVIDER_DEFAULTS.seenDelayMs,
    afterSeen = "collapse",
    scrollOnMount = false,
    className,
    ref,
    ...rest
}: UnreadDividerProps) {
    const reduce = useReducedMotion();
    const root = useRef<HTMLDivElement | null>(null);
    const [seen, setSeen] = useControllableState({
        value: seenProp,
        defaultValue: defaultSeen,
        onChange: onSeenChange,
    });

    useSeen(root, {
        delay: seenDelay,
        enabled: !seen,
        onSeen: () => setSeen(true),
    });

    const mountScroll = useRef(scrollOnMount);
    useEffect(() => {
        const element = root.current;
        if (!mountScroll.current || !element) return;
        const pane = scrollParent(element);
        if (!pane) return;
        const top =
            element.getBoundingClientRect().top -
            pane.getBoundingClientRect().top +
            pane.scrollTop;
        pane.scrollTop = Math.max(
            0,
            top - pane.clientHeight * UNREAD_DIVIDER_DEFAULTS.scrollAnchor,
        );
    }, []);

    const custom = typeof label === "function" && label !== defaultLabel;
    const text = typeof label === "string" ? label : label(count);
    const spoken =
        custom || typeof label === "string" || count === undefined
            ? text
            : `${count} ${text}`;

    const gone = seen && afterSeen === "collapse";
    const dim = seen && afterSeen === "dim";

    return (
        <div
            ref={(node) => {
                root.current = node;
                if (typeof ref === "function") ref(node);
                else if (ref) ref.current = node;
            }}
            role="separator"
            aria-label={spoken}
            aria-hidden={gone || undefined}
            data-state={gone ? "gone" : dim ? "dim" : "new"}
            className={cn(
                "duration-demo-300 ease-in-out-quart grid transition-[grid-template-rows]",
                gone ? "grid-rows-[0fr] delay-300" : "grid-rows-[1fr]",
                className,
            )}
            {...rest}
        >
            <div className="min-h-0 overflow-hidden">
                <div className="flex items-center gap-3 py-2">
                    <UnreadDividerLine
                        side="start"
                        gone={gone}
                        dim={dim}
                        reduce={reduce}
                    />
                    <motion.span
                        aria-hidden
                        className={cn(
                            "text-stealth-11 duration-demo-500 ease-in-out inline-flex h-5 shrink-0 items-center gap-1 rounded-full border px-2 leading-none font-medium tabular-nums transition-[color,border-color,background-color]",
                            dim
                                ? "border-border-light text-text-muted bg-transparent"
                                : "border-border bg-card text-text shadow-soft",
                        )}
                        initial={{
                            opacity: 0,
                            scale: 0.94,
                            y: 3,
                            filter: "blur(2px)",
                        }}
                        animate={
                            gone && !reduce
                                ? {
                                      opacity: 0,
                                      scale: 0.94,
                                      filter: "blur(2px)",
                                  }
                                : {
                                      opacity: gone ? 0 : 1,
                                      scale: 1,
                                      y: 0,
                                      filter: "blur(0px)",
                                  }
                        }
                        transition={{
                            duration: gone ? 0.2 : reduce ? 0.2 : 0.32,
                            ease: gone ? ease.in : ease.out,
                            delay: gone && !reduce ? 0.14 : 0,
                            ...(reduce
                                ? { scale: STILL, y: STILL, filter: STILL }
                                : {}),
                        }}
                    >
                        {!custom &&
                        typeof label !== "string" &&
                        count !== undefined ? (
                            <NumberFlow
                                value={count}
                                animated={!reduce}
                                className="leading-none"
                            />
                        ) : null}
                        <span>{text}</span>
                    </motion.span>
                    <UnreadDividerLine
                        side="end"
                        gone={gone}
                        dim={dim}
                        reduce={reduce}
                    />
                </div>
            </div>
        </div>
    );
}
