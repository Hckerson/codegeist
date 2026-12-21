import { useState } from "react";
import { DrillAside } from "@/components/drill/drill-aside";
import { DrillPicker } from "@/components/drill/drill-picker";
import { DrillScoreView } from "@/components/drill/drill-score-view";
import { DrillStatus } from "@/components/drill/drill-status";
import { StartDrillButton } from "@/components/drill/start-drill-button";
import { PageHeader } from "@/components/patterns/page-header";
import { PageLayout } from "@/components/patterns/page-layout";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { SkeletonCard } from "@/components/ui/skeleton-card";
import { DRILL_COPY, DRILL_PAGE_COPY } from "@/lib/constants";
import { drillViewState } from "@/lib/drill/view-model";
import { useDrillSession } from "@/lib/hooks/use-drill-session";
import { useIncidents } from "@/lib/hooks/use-incidents";
import { drillCandidates, incidentRow } from "@/lib/incidents/rows";
import type { PageRoute } from "@/lib/types/forge";
import { errorDetails } from "@/lib/utils/error-details";

const PICKING = new Set(["pick", "starting", "startError"]);

export function DrillView({
    route,
    navigate,
}: {
    route: PageRoute;
    navigate: (next: PageRoute) => void;
}) {
    const session = useDrillSession(route, navigate);
    const incidents = useIncidents();
    const [now] = useState(() => new Date());
    const [picked, setPicked] = useState<string | null>(null);
    const state = drillViewState({
        drillKey: session.drillKey,
        drill: session.drill,
        start: session.start,
    });
    const candidates = drillCandidates(incidents.data ?? []).map((incident) =>
        incidentRow(incident, now),
    );
    const selected =
        picked ?? session.incidentKey ?? candidates[0]?.incidentKey ?? null;
    const picking = PICKING.has(state);
    const drill = session.drill.data;

    return (
        <PageLayout
            header={
                <PageHeader
                    eyebrow={DRILL_PAGE_COPY.eyebrow}
                    title={DRILL_PAGE_COPY.title}
                    description={DRILL_COPY.intro}
                    actions={
                        picking && candidates.length > 0 ? (
                            <StartDrillButton
                                selected={selected}
                                pending={state === "starting"}
                                onStart={session.startDrill}
                            />
                        ) : undefined
                    }
                />
            }
            aside={
                <DrillAside
                    onOpen={(drillKey) =>
                        navigate({ tab: "drill", issueKey: drillKey })
                    }
                />
            }
        >
            <div className="flex flex-col gap-4" data-drill-state={state}>
                {picking && candidates.length === 0 ? (
                    incidents.isPending ? (
                        <SkeletonCard label={DRILL_COPY.loading} />
                    ) : (
                        <EmptyState
                            variant="first-use"
                            heading={DRILL_COPY.empty}
                        />
                    )
                ) : null}
                {picking && candidates.length > 0 ? (
                    <>
                        <p className="text-text-muted text-sm">
                            {DRILL_COPY.pickHint}
                        </p>
                        <DrillPicker
                            candidates={candidates}
                            selected={selected}
                            pending={state === "starting"}
                            failed={state === "startError"}
                            onSelect={setPicked}
                        />
                    </>
                ) : null}
                {state === "startError" ? (
                    <ErrorState
                        variant="inline"
                        heading={DRILL_COPY.startError}
                        code={
                            errorDetails(session.start.error).code ?? undefined
                        }
                    />
                ) : null}
                {state === "loading" ? (
                    <SkeletonCard label={DRILL_COPY.loading} />
                ) : null}
                {state === "error" ? (
                    <ErrorState
                        heading={DRILL_COPY.error}
                        onRetry={session.drill.refetch}
                        code={
                            errorDetails(session.drill.error).code ?? undefined
                        }
                    />
                ) : null}
                {state === "running" && drill ? (
                    <DrillStatus drill={drill} failed={session.drill.isError} />
                ) : null}
                {state === "done" && drill?.score ? (
                    <DrillScoreView score={drill.score} />
                ) : null}
                {state === "done" && drill && !drill.score ? (
                    <DrillStatus drill={drill} failed={false} />
                ) : null}
            </div>
        </PageLayout>
    );
}
