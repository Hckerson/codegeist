import { useMemo } from "react";
import { useOpenReplay } from "@/lib/hooks/use-open-replay";
import { usePanelMatches } from "@/lib/hooks/use-panel-matches";
import { panelState } from "@/lib/panel/panel-state";

export const usePanel = (issueKey: string | null) => {
    const { cards, isPending, error, retry } = usePanelMatches(issueKey);
    const { openReplay, isOpening, error: replayError } = useOpenReplay();
    const state = useMemo(
        () => panelState({ issueKey, isPending, error, cards, replayError }),
        [issueKey, isPending, error, cards, replayError],
    );
    return { state, retry, openReplay, isOpening };
};
