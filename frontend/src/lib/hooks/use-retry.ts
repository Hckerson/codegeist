import { useEffect, useRef, useState } from "react";

type RetryStatus = "idle" | "pending";

export function useRetry(onRetry: (() => unknown) | undefined) {
    const [retry, setRetry] = useState<RetryStatus>("idle");
    const [spinning, setSpinning] = useState(false);
    const [attempts, setAttempts] = useState(1);
    const [announce, setAnnounce] = useState("");
    const busy = useRef(false);
    const alive = useRef(true);
    useEffect(() => {
        alive.current = true;
        return () => {
            alive.current = false;
        };
    }, []);

    const run = async () => {
        if (!onRetry || busy.current) return;
        busy.current = true;
        setRetry("pending");
        setAnnounce("Trying again…");
        let shownAt = 0;
        const reveal = window.setTimeout(() => {
            shownAt = performance.now();
            setSpinning(true);
        }, 150);
        let ok = true;
        try {
            await onRetry();
        } catch {
            ok = false;
        }
        window.clearTimeout(reveal);
        if (shownAt) {
            const rest = 450 - (performance.now() - shownAt);
            if (rest > 0) await new Promise((r) => window.setTimeout(r, rest));
        }
        busy.current = false;
        if (!alive.current) return;
        setSpinning(false);
        setRetry("idle");
        if (!ok) {
            setAttempts((a) => a + 1);
            setAnnounce(`Still failing after ${attempts + 1} attempts`);
        } else setAnnounce("");
    };

    return { pending: retry === "pending", spinning, attempts, announce, run };
}
