import { useMemo } from "react";
import { useFingerprint } from "@/lib/hooks/use-fingerprint";
import { useSingleResponders } from "@/lib/hooks/use-single-responders";
import { panelCards } from "@/lib/panel/panel-card";

export const usePanelMatches = (issueKey: string | null) => {
    const matches = useFingerprint(issueKey);
    const responders = useSingleResponders();
    const cards = useMemo(
        () =>
            matches.data
                ? panelCards(matches.data, responders.data ?? [], issueKey)
                : [],
        [matches.data, responders.data, issueKey],
    );
    return {
        cards,
        isPending: issueKey !== null && matches.isPending,
        error: matches.error,
        retry: matches.refetch,
    };
};
