import type { PanelCard } from "@/lib/panel/panel-card";

export type PanelState =
    | { kind: "noIssue" }
    | { kind: "loading" }
    | { kind: "error"; error: Error }
    | { kind: "noMatch" }
    | { kind: "one"; card: PanelCard; replayFailed: boolean }
    | { kind: "several"; cards: PanelCard[]; replayFailed: boolean };

export type PanelInputs = {
    issueKey: string | null;
    isPending: boolean;
    error: Error | null;
    cards: readonly PanelCard[];
    replayError: Error | null;
};

export const panelState = ({
    issueKey,
    isPending,
    error,
    cards,
    replayError,
}: PanelInputs): PanelState => {
    if (issueKey === null) return { kind: "noIssue" };
    if (error) return { kind: "error", error };
    if (isPending) return { kind: "loading" };
    const replayFailed = replayError !== null;
    const [only, ...rest] = cards;
    if (!only) return { kind: "noMatch" };
    if (rest.length === 0) return { kind: "one", card: only, replayFailed };
    return { kind: "several", cards: [...cards], replayFailed };
};
