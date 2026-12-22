import { IDLE_PREFETCH_TIMEOUT } from "@/lib/constants";

export const whenIdle = (task: () => void): (() => void) => {
    if (typeof requestIdleCallback === "function") {
        const handle = requestIdleCallback(task, {
            timeout: IDLE_PREFETCH_TIMEOUT,
        });
        return () => cancelIdleCallback(handle);
    }
    const handle = setTimeout(task, IDLE_PREFETCH_TIMEOUT);
    return () => clearTimeout(handle);
};
