import { useEffect, useRef, type RefObject } from "react";
import { UNREAD_DIVIDER_DEFAULTS } from "@/lib/constants";

export function useSeen(
    ref: RefObject<Element | null>,
    {
        delay = UNREAD_DIVIDER_DEFAULTS.seenDelayMs,
        enabled = true,
        onSeen,
    }: {
        delay?: number | undefined;
        enabled?: boolean | undefined;
        onSeen: () => void;
    },
) {
    const callback = useRef(onSeen);
    useEffect(() => {
        callback.current = onSeen;
    });
    useEffect(() => {
        const element = ref.current;
        if (!element || !enabled) return;
        let visible = false;
        let timer: number | undefined;
        const sync = () => {
            window.clearTimeout(timer);
            timer = undefined;
            if (visible && document.visibilityState === "visible")
                timer = window.setTimeout(() => callback.current(), delay);
        };
        const observer = new IntersectionObserver(
            ([entry]) => {
                visible =
                    !!entry &&
                    entry.intersectionRatio >=
                        UNREAD_DIVIDER_DEFAULTS.seenRatio;
                sync();
            },
            { threshold: [0, UNREAD_DIVIDER_DEFAULTS.seenRatio, 1] },
        );
        observer.observe(element);
        document.addEventListener("visibilitychange", sync);
        return () => {
            observer.disconnect();
            document.removeEventListener("visibilitychange", sync);
            window.clearTimeout(timer);
        };
    }, [ref, delay, enabled]);
}
