import type { Replay } from "../../../shared/replay";
import { MINOR_UNITS_PER_MAJOR } from "../constants";
import { durationMinutes } from "../money";

const formatMoney = (amountMinor: number, currency: string): string =>
    new Intl.NumberFormat("en", {
        style: "currency",
        currency,
        maximumFractionDigits: 0,
    }).format(amountMinor / MINOR_UNITS_PER_MAJOR);

const minutes = (value: number): string => `${Math.round(value)} min`;

export const narrate = (replay: Replay): string[] => {
    const lines = [
        `${replay.incidentKey} "${replay.title}" opened at ${replay.startedAt}.`,
    ];
    const reports = replay.frames.filter(
        (frame) => frame.event.lane === "money",
    ).length;
    if (reports > 0) {
        lines.push(`${reports} customer reports are linked to it.`);
    }
    for (const exposure of replay.exposure) {
        lines.push(
            `Money exposed: ${formatMoney(exposure.totalMinor, exposure.currency)} (${formatMoney(exposure.perHourMinor, exposure.currency)} per hour).`,
        );
    }
    const [first, ...others] = replay.responders;
    if (first) {
        lines.push(
            `First response by ${first.displayName} after ${minutes(durationMinutes(replay.startedAt, first.firstActionAt))}; ${others.length} other responders.`,
        );
    } else {
        lines.push("Nobody has responded yet.");
    }
    lines.push(
        replay.resolvedAt
            ? `Resolved after ${minutes(durationMinutes(replay.startedAt, replay.resolvedAt))}.`
            : "Still open.",
    );
    return lines;
};
