import { useEffect, useRef, useState } from "react";

function nextCount(n: number) {
    const r = Math.random();
    const size =
        r < 0.08
            ? 8 + Math.floor(Math.random() * 12)
            : 1 + Math.floor(Math.random() * 4);
    const sign = Math.random() < 0.56 ? 1 : -1;
    return Math.max(1, n + sign * size);
}

export function useViewerCount(start: number, paused: boolean) {
    const [count, setCount] = useState(start);
    const [visible, setVisible] = useState(true);
    const node = useRef<HTMLElement | null>(null);

    useEffect(() => {
        const el = node.current;
        if (paused || !el) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry) setVisible(entry.isIntersecting);
        });
        observer.observe(el);
        return () => observer.disconnect();
    }, [paused]);

    useEffect(() => {
        if (paused || !visible) return;
        let timer: ReturnType<typeof setTimeout>;
        const tick = () => {
            timer = setTimeout(
                () => {
                    if (document.visibilityState === "visible")
                        setCount(nextCount);
                    tick();
                },
                900 + Math.random() * 1800,
            );
        };
        tick();
        return () => clearTimeout(timer);
    }, [paused, visible]);

    return [count, node] as const;
}
