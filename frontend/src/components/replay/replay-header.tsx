import { LiveIndicator } from "@/components/live-indicator";
import { PageHeader } from "@/components/patterns/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CHAPTER_JOINER, REPLAY_COPY } from "@/lib/constants";
import { useOpenIssue } from "@/lib/hooks/use-open-issue";
import type { Replay } from "@/lib/types/replay";
import { zoneLabel } from "@/lib/utils/local-time";
import type { ReactNode } from "react";

type ReplayHeaderProps = {
    replay: Replay;
    timeMode: ReactNode;
};

export function ReplayHeader({ replay, timeMode }: ReplayHeaderProps) {
    const openIssue = useOpenIssue();
    return (
        <PageHeader
            eyebrow={
                <span className="inline-flex items-center gap-2">
                    <span>{replay.incidentKey}</span>
                    {replay.resolvedAt === null ? (
                        <>
                            <span aria-hidden>{CHAPTER_JOINER.trim()}</span>
                            <LiveIndicator label={REPLAY_COPY.live} />
                        </>
                    ) : replay.status ? (
                        <>
                            <span aria-hidden>{CHAPTER_JOINER.trim()}</span>
                            <Badge variant="secondary">
                                {replay.status.name}
                            </Badge>
                        </>
                    ) : null}
                </span>
            }
            title={replay.title}
            description={REPLAY_COPY.timesShownIn(zoneLabel(replay.startedAt))}
            actions={
                <>
                    {timeMode}
                    <Button
                        variant="secondary"
                        size="sm"
                        disabled={openIssue.isPending}
                        onClick={() => openIssue.mutate(replay.incidentKey)}
                    >
                        {REPLAY_COPY.openInJira}
                    </Button>
                </>
            }
        />
    );
}
