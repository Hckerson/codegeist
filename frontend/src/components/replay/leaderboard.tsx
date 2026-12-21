import type { Format } from "@number-flow/react";
import { LayoutGroup } from "motion/react";
import { type ComponentProps, useEffect, useMemo, useState } from "react";
import { LeaderboardRow } from "@/components/replay/leaderboard-row";
import {
    LEADERBOARD_LIMIT,
    LEADERBOARD_LOADING_ROWS,
    LEADERBOARD_MOVE_CLEAR_MS,
    ORDINAL_SUFFIXES,
    REPLAY_COPY,
} from "@/lib/constants";
import { useLocale } from "@/lib/hooks/use-locale";
import { rankEntries } from "@/lib/replay/leaderboard";
import type { LeaderboardEntry } from "@/lib/types/replay";
import { cn } from "@/lib/utils/cn";

type LeaderboardProps = Omit<ComponentProps<"div">, "children"> & {
    entries: LeaderboardEntry[];
    youId?: string | undefined;
    limit?: number | undefined;
    label?: string | undefined;
    format?: Format | undefined;
    suffix?: string | undefined;
    locale?: string | undefined;
    scoreLabel?: string | undefined;
    loading?: boolean | undefined;
    emptyLabel?: string | undefined;
};

type Movement = {
    entries: LeaderboardEntry[];
    ranks: Map<string, number>;
    moves: Map<string, number>;
    tick: number;
};

export function Leaderboard({
    entries,
    youId,
    limit = LEADERBOARD_LIMIT,
    label = REPLAY_COPY.responders,
    format,
    suffix,
    locale: localeProp,
    scoreLabel = REPLAY_COPY.actionsHeader,
    loading = false,
    emptyLabel = REPLAY_COPY.noResponders,
    className,
    ...rest
}: LeaderboardProps) {
    const locale = useLocale(localeProp);
    const ranked = useMemo(() => rankEntries(entries), [entries]);
    const [prev, setPrev] = useState<Movement>(() => ({
        entries,
        ranks: new Map(ranked.map((entry) => [entry.id, entry.rank])),
        moves: new Map(),
        tick: 0,
    }));
    if (prev.entries !== entries) {
        const moves = new Map<string, number>();
        for (const entry of ranked) {
            const before = prev.ranks.get(entry.id);
            if (before !== undefined && before !== entry.rank) {
                moves.set(entry.id, before - entry.rank);
            }
        }
        setPrev({
            entries,
            ranks: new Map(ranked.map((entry) => [entry.id, entry.rank])),
            moves: moves.size ? moves : prev.moves,
            tick: moves.size ? prev.tick + 1 : prev.tick,
        });
    }

    useEffect(() => {
        if (!prev.moves.size) return;
        const timer = window.setTimeout(
            () => setPrev((current) => ({ ...current, moves: new Map() })),
            LEADERBOARD_MOVE_CLEAR_MS,
        );
        return () => window.clearTimeout(timer);
    }, [prev.tick, prev.moves.size]);

    const you = youId ? ranked.find((entry) => entry.id === youId) : undefined;
    const pinned =
        you && !ranked.slice(0, limit).some((entry) => entry.id === you.id)
            ? you
            : undefined;
    const top = ranked.slice(0, pinned ? limit - 1 : limit);
    const ordinal = useMemo(
        () => new Intl.PluralRules(locale, { type: "ordinal" }),
        [locale],
    );
    const nth = (n: number) =>
        locale.startsWith("en")
            ? `${n}${ORDINAL_SUFFIXES[ordinal.select(n)] ?? "th"}`
            : `#${n}`;
    const youMove = you ? prev.moves.get(you.id) : undefined;
    const row = (entry: (typeof ranked)[number]) => (
        <LeaderboardRow
            key={entry.id}
            entry={entry}
            isYou={entry.id === youId}
            move={prev.moves.get(entry.id)}
            tick={prev.tick}
            locale={locale}
            format={format}
            suffix={suffix}
        />
    );

    return (
        <div
            data-slot="leaderboard"
            aria-busy={loading || undefined}
            className={cn("flex w-full min-w-0 flex-col", className)}
            {...rest}
        >
            <div
                aria-hidden
                className="text-text-muted text-stealth-2xs tracking-demo-caps grid grid-cols-[48px_minmax(0,1fr)_auto] gap-2.5 px-2.5 pb-1.5 font-mono uppercase"
            >
                <span>{REPLAY_COPY.rankHeader}</span>
                <span>{REPLAY_COPY.nameHeader}</span>
                <span>{scoreLabel}</span>
            </div>
            {loading && !entries.length ? (
                <ul
                    aria-label={`${label}${REPLAY_COPY.loadingSuffix}`}
                    className="flex flex-col"
                >
                    {Array.from(
                        { length: Math.min(limit, LEADERBOARD_LOADING_ROWS) },
                        (_, index) => (
                            <li
                                key={index}
                                className="grid h-11 grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-2.5 px-2.5"
                            >
                                <span className="bg-skeleton rounded-demo-sm h-2.5 w-3" />
                                <span className="flex items-center gap-2.5">
                                    <span className="bg-skeleton motion-safe:animate-pulse-soft size-7 rounded-full" />
                                    <span
                                        className="bg-skeleton motion-safe:animate-pulse-soft rounded-demo-sm h-2.5"
                                        style={{
                                            width: 70 + ((index * 41) % 60),
                                        }}
                                    />
                                </span>
                                <span className="bg-skeleton motion-safe:animate-pulse-soft rounded-demo-sm h-2.5 w-12" />
                            </li>
                        ),
                    )}
                </ul>
            ) : !ranked.length ? (
                <p
                    role="status"
                    className="text-text-muted text-stealth-12-5 grid h-24 place-items-center"
                >
                    {emptyLabel}
                </p>
            ) : (
                <LayoutGroup>
                    <ol
                        aria-label={label}
                        className={cn(
                            "duration-demo-200 flex flex-col transition-opacity ease-in-out",
                            loading && "opacity-50",
                        )}
                    >
                        {top.map(row)}
                    </ol>
                    {pinned ? (
                        <ol
                            aria-label={REPLAY_COPY.yourPosition}
                            start={pinned.rank}
                            className="before:bg-border-light relative flex flex-col before:absolute before:inset-x-2.5 before:top-0 before:h-px before:content-['']"
                        >
                            {row(pinned)}
                        </ol>
                    ) : null}
                </LayoutGroup>
            )}
            <span role="status" aria-live="polite" className="sr-only">
                {you && youMove !== undefined
                    ? REPLAY_COPY.movedTo(
                          youMove > 0 ? "up" : "down",
                          nth(you.rank),
                      )
                    : ""}
            </span>
        </div>
    );
}
