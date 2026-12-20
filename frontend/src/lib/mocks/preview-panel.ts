import type { QueryClient } from "@tanstack/react-query";
import { ACTION_KEYS } from "@shared/actions";
import { MOCK_MATCHES, MOCK_PANEL_ISSUE_KEY } from "@/lib/mocks/incidents";

const PREVIEW_PANEL_STATE_PARAM = "panelState";

const PANEL_PREVIEW_STATES = [
    "matches",
    "loading",
    "error",
    "noIssue",
    "noMatch",
] as const;

type PanelPreviewState = (typeof PANEL_PREVIEW_STATES)[number];

const panelPreviewState = (): PanelPreviewState => {
    const requested = new URLSearchParams(location.search).get(
        PREVIEW_PANEL_STATE_PARAM,
    );
    return (
        PANEL_PREVIEW_STATES.find((state) => state === requested) ?? "matches"
    );
};

export const previewPanelIssueKey = () =>
    panelPreviewState() === "noIssue" ? null : MOCK_PANEL_ISSUE_KEY;

export const seedPanelMatches = (queryClient: QueryClient) => {
    const queryKey = [ACTION_KEYS.matchFingerprint, MOCK_PANEL_ISSUE_KEY];
    switch (panelPreviewState()) {
        case "matches":
            queryClient.setQueryData(queryKey, MOCK_MATCHES);
            return;
        case "noMatch":
            queryClient.setQueryData(queryKey, []);
            return;
        case "loading":
            queryClient.setQueryDefaults(queryKey, { enabled: false });
            return;
        case "error":
        case "noIssue":
            return;
    }
};
