import { useEffect, type RefObject } from "react";
import { TABS_FADE_PX } from "@/lib/constants";

export function useOverflowEdges(
    ref: RefObject<HTMLElement | null>,
    fade = TABS_FADE_PX,
) {
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        let frame = 0;
        const update = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const x = Math.abs(el.scrollLeft);
                const max = el.scrollWidth - el.clientWidth;
                const start = x > 1;
                const end = max - x > 1;
                el.style.setProperty(
                    "--fade-start",
                    start ? `${fade}px` : "0px",
                );
                el.style.setProperty("--fade-end", end ? `${fade}px` : "0px");
                el.toggleAttribute("data-overflow-start", start);
                el.toggleAttribute("data-overflow-end", end);
            });
        };
        update();
        el.addEventListener("scroll", update, { passive: true });
        const ro = new ResizeObserver(update);
        ro.observe(el);
        for (const child of el.children) ro.observe(child);
        const mo = new MutationObserver(() => {
            for (const child of el.children) ro.observe(child);
            update();
        });
        mo.observe(el, { childList: true });
        return () => {
            cancelAnimationFrame(frame);
            el.removeEventListener("scroll", update);
            ro.disconnect();
            mo.disconnect();
        };
    }, [ref, fade]);
}

export function revealActiveTab(list: HTMLElement, smooth: boolean) {
    const tab = list.querySelector<HTMLElement>("[role=tab][data-active]");
    if (!tab || list.scrollWidth <= list.clientWidth) return;
    const left = tab.offsetLeft - TABS_FADE_PX;
    const right =
        tab.offsetLeft + tab.offsetWidth + TABS_FADE_PX - list.clientWidth;
    const target =
        list.scrollLeft > left ? left : list.scrollLeft < right ? right : null;
    if (target !== null)
        list.scrollTo({ left: target, behavior: smooth ? "smooth" : "auto" });
}
