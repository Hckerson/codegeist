import type { Antibody } from "../../shared/antibody";
import type { ReplayFrame, Replay } from "../../shared/replay";
import {
    MINOR_UNITS_PER_MAJOR,
    POSTMORTEM_COPY,
    POSTMORTEM_HIGHLIGHT_KINDS,
    POSTMORTEM_HIGHLIGHT_LIMIT,
} from "./constants";
import { durationMinutes } from "./money";
import { bulletList, heading, paragraph } from "./storage-format";

export type PostmortemInput = {
    replay: Replay;
    narrative: readonly string[];
    antibody: Antibody | null;
};

const moneyLabel = (amountMinor: number, currency: string): string => {
    const major = amountMinor / MINOR_UNITS_PER_MAJOR;
    try {
        return new Intl.NumberFormat("en", {
            style: "currency",
            currency,
            maximumFractionDigits: 0,
        }).format(major);
    } catch (error) {
        if (!(error instanceof RangeError)) throw error;
        return `${currency} ${Math.round(major).toLocaleString("en")}`;
    }
};

const offsetLabel = (minutes: number): string => `+${Math.round(minutes)} min`;

export const postmortemTitle = (replay: Replay): string =>
    `${POSTMORTEM_COPY.titlePrefix} ${replay.incidentKey}: ${replay.title}`;

export const highlightsOf = (replay: Replay): ReplayFrame[] =>
    replay.frames
        .filter((frame) => POSTMORTEM_HIGHLIGHT_KINDS.has(frame.event.kind))
        .slice(0, POSTMORTEM_HIGHLIGHT_LIMIT);

const highlightLine = (frame: ReplayFrame): string => {
    const who = frame.event.actor ? ` (${frame.event.actor.displayName})` : "";
    return `${offsetLabel(frame.realOffsetMinutes)}: ${frame.event.summary}${who}`;
};

const moneyLines = (replay: Replay): string[] =>
    replay.exposure.map(
        (exposure) =>
            `${moneyLabel(exposure.totalMinor, exposure.currency)} ${POSTMORTEM_COPY.exposedTotal}, ${moneyLabel(exposure.perHourMinor, exposure.currency)} ${POSTMORTEM_COPY.perHour}`,
    );

const responderLines = (replay: Replay): string[] =>
    replay.responders.map(
        (responder) =>
            `${responder.displayName}: ${responder.actionCount} ${POSTMORTEM_COPY.actions}, ${POSTMORTEM_COPY.firstAction} ${offsetLabel(durationMinutes(replay.startedAt, responder.firstActionAt))}`,
    );

const listOrNone = (items: readonly string[]): string =>
    items.length > 0
        ? bulletList(items)
        : paragraph(POSTMORTEM_COPY.noneRecorded);

export const postmortemStorage = ({
    replay,
    narrative,
    antibody,
}: PostmortemInput): string =>
    [
        heading(POSTMORTEM_COPY.summary),
        ...narrative.map(paragraph),
        heading(POSTMORTEM_COPY.timeline),
        listOrNone(highlightsOf(replay).map(highlightLine)),
        heading(POSTMORTEM_COPY.money),
        listOrNone(moneyLines(replay)),
        heading(POSTMORTEM_COPY.responders),
        listOrNone(responderLines(replay)),
        heading(POSTMORTEM_COPY.rootCause),
        paragraph(antibody?.rootCauseStep ?? POSTMORTEM_COPY.noneRecorded),
        heading(POSTMORTEM_COPY.firstChecks),
        listOrNone(antibody?.firstChecks ?? []),
    ].join("");
