import type { ActionOutput, ActionPayload } from "../../shared/actions";
import {
    findSingleResponders,
    listIncidents,
    matchIssue,
} from "../lib/incidents";
import { buildReplay } from "../lib/replay/build";
import { narrate } from "../lib/replay/narrate";

export const getReplay = ({
    issueKey,
}: ActionPayload<"getReplay">): Promise<ActionOutput<"getReplay">> =>
    buildReplay(issueKey);

export const getIncidents = (): Promise<ActionOutput<"listIncidents">> =>
    listIncidents();

export const getFingerprintMatches = ({
    issueKey,
}: ActionPayload<"matchFingerprint">): Promise<
    ActionOutput<"matchFingerprint">
> => matchIssue(issueKey);

export const explainIncident = async ({
    issueKey,
}: ActionPayload<"explainIncident">): Promise<
    ActionOutput<"explainIncident">
> => ({
    incidentKey: issueKey,
    narrative: narrate(await buildReplay(issueKey)),
});

export const getSingleResponders = (): Promise<
    ActionOutput<"listSingleResponders">
> => findSingleResponders();
