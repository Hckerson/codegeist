import { useSyncExternalStore } from "react";
import { PATTERNS_COPY, TIMELINE_CLOCK } from "@/lib/constants";
import type { ActivityEvent } from "@/lib/types";

const MS_PER_DAY = 86_400_000;
const MS_PER_SECOND = 1000;
const SECONDS_PER_MINUTE = 60;
const SECONDS_PER_HOUR = 3600;

const ticker = (() => {
    const listeners = new Set<() => void>();
    let now = 0;
    let timer: number | undefined;
    const read = () =>
        Math.floor(Date.now() / TIMELINE_CLOCK.stepMs) * TIMELINE_CLOCK.stepMs;
    return {
        subscribe(listener: () => void) {
            listeners.add(listener);
            if (listeners.size === 1) {
                now = read();
                timer = window.setInterval(() => {
                    const next = read();
                    if (next === now) return;
                    now = next;
                    listeners.forEach((notify) => notify());
                }, TIMELINE_CLOCK.pollMs);
            }
            return () => {
                listeners.delete(listener);
                if (!listeners.size) window.clearInterval(timer);
            };
        },
        get: () => (now ||= read()),
    };
})();

export function useNow() {
    return useSyncExternalStore(ticker.subscribe, ticker.get, () => null);
}

export const toDate = (date: ActivityEvent["date"]) =>
    date instanceof Date ? date : new Date(date);

export const dayKey = (date: Date, utc: boolean) =>
    utc
        ? date.toISOString().slice(0, 10)
        : `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;

const startOfDay = (date: Date) =>
    new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();

const capitalise = (text: string, locale: string) =>
    text.charAt(0).toLocaleUpperCase(locale) + text.slice(1);

export function dayLabel(date: Date, now: number | null, locale: string) {
    if (now === null)
        return new Intl.DateTimeFormat(locale, {
            day: "numeric",
            month: "short",
            year: "numeric",
            timeZone: "UTC",
        }).format(date);
    const days = Math.round(
        (startOfDay(new Date(now)) - startOfDay(date)) / MS_PER_DAY,
    );
    if (days === 0 || days === 1)
        return capitalise(
            new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(
                -days,
                "day",
            ),
            locale,
        );
    if (days > 1 && days < TIMELINE_CLOCK.weekDays)
        return new Intl.DateTimeFormat(locale, { weekday: "long" }).format(
            date,
        );
    const sameYear = new Date(now).getFullYear() === date.getFullYear();
    return new Intl.DateTimeFormat(locale, {
        day: "numeric",
        month: "short",
        ...(sameYear ? {} : { year: "numeric" }),
    }).format(date);
}

export function timeLabel(date: Date, now: number | null, locale: string) {
    const clock = new Intl.DateTimeFormat(locale, {
        hour: "numeric",
        minute: "2-digit",
        ...(now === null ? { timeZone: "UTC" } : {}),
    }).format(date);
    if (now === null) return clock;
    const seconds = (now - date.getTime()) / MS_PER_SECOND;
    if (seconds < TIMELINE_CLOCK.justNowSeconds) return PATTERNS_COPY.justNow;
    const relative = new Intl.RelativeTimeFormat(locale, {
        style: "narrow",
        numeric: "always",
    });
    if (seconds < SECONDS_PER_HOUR)
        return relative.format(
            -Math.max(1, Math.round(seconds / SECONDS_PER_MINUTE)),
            "minute",
        );
    if (seconds < TIMELINE_CLOCK.relativeHours * SECONDS_PER_HOUR)
        return relative.format(-Math.floor(seconds / SECONDS_PER_HOUR), "hour");
    return clock;
}

export function absoluteLabel(date: Date, now: number | null, locale: string) {
    return new Intl.DateTimeFormat(locale, {
        dateStyle: "medium",
        timeStyle: "short",
        ...(now === null ? { timeZone: "UTC" } : {}),
    }).format(date);
}
