import { ReplayStage } from "@/components/replay/replay-stage";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { SkeletonRow } from "@/components/ui/skeleton-row";
import { COMMON_COPY, REPLAY_COPY } from "@/lib/constants";
import { useReplay } from "@/lib/hooks/use-replay";
import type { PageRoute } from "@/lib/types/forge";
import { errorDetails } from "@/lib/utils/error-details";

type ReplayViewProps = {
    route: PageRoute;
    navigate: (next: PageRoute) => void;
};

export function ReplayView({ route, navigate }: ReplayViewProps) {
    const issueKey = route.tab === "replay" ? route.issueKey : null;
    const replay = useReplay(issueKey);

    if (!issueKey) {
        return (
            <EmptyState heading={REPLAY_COPY.pick}>
                <Button
                    variant="outline"
                    onClick={() =>
                        navigate({ tab: "incidents", issueKey: null })
                    }
                >
                    {REPLAY_COPY.browseIncidents}
                </Button>
            </EmptyState>
        );
    }
    if (!replay.data) {
        if (!replay.isError) return <SkeletonRow count={6} />;
        const { code, message } = errorDetails(replay.error);
        return (
            <ErrorState
                heading={REPLAY_COPY.loadError}
                description={message}
                code={code ?? undefined}
                onRetry={() => replay.refetch()}
                retryLabel={COMMON_COPY.retry}
            />
        );
    }

    if (!replay.data.frames.length) {
        return <EmptyState heading={REPLAY_COPY.noFrames} />;
    }
    return <ReplayStage key={replay.data.incidentKey} replay={replay.data} />;
}
