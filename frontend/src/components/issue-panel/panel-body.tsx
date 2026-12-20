import { MatchCard } from "@/components/issue-panel/match-card";
import { PanelSkeleton } from "@/components/issue-panel/panel-skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { COMMON_COPY, PANEL_COPY } from "@/lib/constants";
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
            return <EmptyState size="sm" heading={PANEL_COPY.noIssue} />;
        case "loading":
            return <PanelSkeleton />;
        case "error": {
            const { code, message } = errorDetails(state.error);
            return (
                <ErrorState
                    variant="inline"
                    heading={PANEL_COPY.loadFailed}
                    description={message}
                    code={code ?? undefined}
                    retryLabel={COMMON_COPY.retry}
                    onRetry={retry}
                />
            );
        }
        case "noMatch":
            return (
                <EmptyState
                    size="sm"
                    variant="no-results"
                    heading={PANEL_COPY.noMatch}
                />
            );
        case "one":
        case "several":
            return (
                <>
                    {state.replayFailed ? (
                        <ErrorState
                            variant="inline"
                            tone="warning"
                            heading={PANEL_COPY.replayFailed}
                        />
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
