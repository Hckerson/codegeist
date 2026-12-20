import type { ActionOutput } from "@shared/actions";
import {
    COMMON_COPY,
    DRILL_COPY,
    MINOR_UNITS_PER_MAJOR,
} from "@/lib/constants";
import { scoreRows, type ScoreRow } from "@/lib/drill/score-card";
import { formatMoney } from "@/lib/utils/money";
import type { DrillScore, DrillVerdict } from "@/lib/types/drill";

type DrillStatus = ActionOutput<"getDrill">;

export type DrillViewState =
    | "pick"
    | "starting"
    | "startError"
    | "loading"
    | "error"
    | "running"
    | "done";

export type ScoreLine = {
    metric: ScoreRow["metric"];
    label: string;
    original: string;
    drill: string;
    delta: string;
    deltaValue: number | null;
    currency: string | null;
    improved: boolean | null;
    tone: VerdictTone;
};

export type VerdictTone = "good" | "bad" | "neutral";

const VERDICT_TONES: Record<DrillVerdict, VerdictTone> = {
    faster: "good",
    slower: "bad",
    same: "neutral",
};

export const drillViewState = (input: {
    drillKey: string | null;
    drill: { data: DrillStatus | undefined; isError: boolean };
    start: { isPending: boolean; isError: boolean };
}): DrillViewState => {
    if (input.start.isPending) return "starting";
    if (!input.drillKey) return input.start.isError ? "startError" : "pick";
    if (input.drill.data) return input.drill.data.status;
    return input.drill.isError ? "error" : "loading";
};

export const drillProgress = (drill: DrillStatus) => {
    const arrived = Math.min(drill.ticketsArrived, drill.stepCount);
    return {
        text: DRILL_COPY.progress(arrived, drill.stepCount),
        ratio: arrived / drill.stepCount,
    };
};

const valueText = (value: number | string | null) => {
    if (value === null) return DRILL_COPY.noData;
    return typeof value === "number" ? COMMON_COPY.minutes(value) : value;
};

const currencyOf = (score: DrillScore) =>
    score.original.currency ?? score.drill.currency;

const deltaText = (row: ScoreRow, score: DrillScore) => {
    if (row.delta === null) return DRILL_COPY.noData;
    if (Math.round(row.delta) === 0) return DRILL_COPY.deltaSame;
    if (row.metric !== "moneyLost") return DRILL_COPY.deltaMinutes(row.delta);
    const currency = currencyOf(score);
    if (!currency) return DRILL_COPY.noData;
    const amount = formatMoney({ amountMinor: Math.abs(row.delta), currency });
    return `${row.delta > 0 ? "+" : "−"}${amount}`;
};

const toneOf = (improved: boolean | null): VerdictTone => {
    if (improved === null) return "neutral";
    return improved ? "good" : "bad";
};

const deltaValueOf = (row: ScoreRow) => {
    if (row.delta === null) return null;
    return row.metric === "moneyLost"
        ? row.delta / MINOR_UNITS_PER_MAJOR
        : Math.round(row.delta);
};

export const scoreLines = (score: DrillScore): ScoreLine[] =>
    scoreRows(score).map((row) => ({
        metric: row.metric,
        label: DRILL_COPY[row.metric],
        original: valueText(row.original),
        drill: valueText(row.drill),
        delta: deltaText(row, score),
        deltaValue: deltaValueOf(row),
        currency: row.metric === "moneyLost" ? currencyOf(score) : null,
        improved: row.improved,
        tone: toneOf(row.improved),
    }));

export const verdictCopy = (verdict: DrillVerdict) => ({
    label: DRILL_COPY.verdicts[verdict],
    tone: VERDICT_TONES[verdict],
});
