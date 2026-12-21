import type { ActionOutput, ActionPayload } from "../../shared/actions";
import { beginDrill, drillStatus } from "../lib/drill/drill";
import { listDrills as listDrillSummaries } from "../lib/drill/list";
import type { ResolverContext } from "../lib/resolver";
import { invokerOf } from "../lib/staging/run";
import { seedPastIncidents } from "../lib/staging/seed";
import { stageLiveIncident } from "../lib/staging/stage";

export const seedWorkspace = (
    { projectKey, spaceKey }: ActionPayload<"seedWorkspace">,
    context: ResolverContext,
): Promise<ActionOutput<"seedWorkspace">> =>
    seedPastIncidents(projectKey, invokerOf(context), spaceKey ?? null);

export const stageIncident = (
    { projectKey }: ActionPayload<"stageIncident">,
    context: ResolverContext,
): Promise<ActionOutput<"stageIncident">> =>
    stageLiveIncident(projectKey, invokerOf(context));

export const startDrill = (
    { incidentKey }: ActionPayload<"startDrill">,
    context: ResolverContext,
): Promise<ActionOutput<"startDrill">> =>
    beginDrill(incidentKey, invokerOf(context));

export const getDrill = ({
    drillKey,
}: ActionPayload<"getDrill">): Promise<ActionOutput<"getDrill">> =>
    drillStatus(drillKey);

export const listDrills = (): Promise<ActionOutput<"listDrills">> =>
    listDrillSummaries();
