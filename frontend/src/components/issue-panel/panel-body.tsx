import { MatchCard } from "@/components/issue-panel/match-card";
import { InlineErrorSlot } from "@/components/issue-panel/inline-error-slot";
import { SkeletonSlot } from "@/components/issue-panel/skeleton-slot";
import { PANEL_COPY } from "@/lib/constants";
import { usePanel } from "@/lib/hooks/use-panel";
import type { PanelCard } from "@/lib/panel/panel-card";
import type { PanelState } from "@/lib/panel/panel-state";
import { errorDetails } from "@/lib/utils/error-details";

const cardsOf = (state: PanelState): PanelCard[] => {
    if (state.kind === "one") return [state.card];
    if (state.kind === "several") return state.cards;
    return [];
};

export function PanelBody({ issueKey }: { issueKey: string | null }) {
    const { state, retry, openReplay, isOpening } = usePanel(issueKey);
    switch (state.kind) {
        case "noIssue":
            return (
                <p className="text-text-secondary text-base">
                    {PANEL_COPY.noIssue}
                </p>
            );
        case "loading":
            return <SkeletonSlot />;
        case "error":
            return (
                <InlineErrorSlot
                    message={errorDetails(state.error).message}
                    onRetry={() => void retry()}
                />
            );
        case "noMatch":
            return (
                <p className="text-text-secondary text-base">
                    {PANEL_COPY.noMatch}
                </p>
            );
        case "one":
        case "several":
            return (
                <>
                    {state.replayFailed ? (
                        <InlineErrorSlot message={PANEL_COPY.replayFailed} />
                    ) : null}
                    <ul className="flex flex-col gap-3">
                        {cardsOf(state).map((card) => (
                            <li key={card.id}>
                                <MatchCard
                                    card={card}
                                    onReplay={openReplay}
                                    isOpening={isOpening}
                                />
                            </li>
                        ))}
                    </ul>
                </>
            );
    }
}
