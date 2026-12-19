import type { AntibodyMatch } from "../../shared/antibody";
import type { IncidentSummary, SingleResponder } from "../../shared/replay";
import { INCIDENT_LABEL, INCIDENT_LIST_LIMIT } from "./constants";
import { matchAntibodies } from "./fingerprint/match";
import { listAntibodies } from "./fingerprint/store";
import { exposureOf, parseAmounts } from "./money";
import { incidentEvents, linkedTickets } from "./replay/build";
import { issueText } from "./replay/jira-events";
import { getIssue, jiraAs, searchIssues } from "./sources/jira";
import { scriptedResolvedAt } from "./staging/seed-script";
import type { JiraIssue } from "./sources/jira-schemas";
import { singleResponders } from "./timeline/responders";

const incidentJql = `labels = "${INCIDENT_LABEL}" ORDER BY created DESC`;

const componentOf = (issue: JiraIssue): string | null =>
    issue.fields.components[0]?.name ?? null;

const listIncidentIssues = (): Promise<JiraIssue[]> =>
    searchIssues(jiraAs(), incidentJql, INCIDENT_LIST_LIMIT);

export const listIncidents = async (): Promise<IncidentSummary[]> => {
    const [issues, antibodies] = await Promise.all([
        listIncidentIssues(),
        listAntibodies(),
    ]);
    const withAntibody = new Set(antibodies.map((a) => a.incidentKey));
    return Promise.all(
        issues.map(async (issue) => {
            const tickets = await linkedTickets(issue.key);
            const startedAt = new Date(issue.fields.created).toISOString();
            const resolvedAt =
                scriptedResolvedAt(issue) ??
                (issue.fields.resolutiondate
                    ? new Date(issue.fields.resolutiondate).toISOString()
                    : null);
            return {
                incidentKey: issue.key,
                title: issue.fields.summary,
                component: componentOf(issue),
                startedAt,
                resolvedAt,
                status: issue.fields.status ?? null,
                exposure: exposureOf(
                    [issue, ...tickets].flatMap((item) =>
                        parseAmounts(issueText(item)),
                    ),
                    startedAt,
                    resolvedAt ?? new Date().toISOString(),
                ),
                hasAntibody: withAntibody.has(issue.key),
            };
        }),
    );
};

export const matchIssue = async (
    issueKey: string,
): Promise<AntibodyMatch[]> => {
    const [issue, antibodies] = await Promise.all([
        getIssue(jiraAs(), issueKey),
        listAntibodies(),
    ]);
    return matchAntibodies(
        { text: issueText(issue), component: componentOf(issue) },
        antibodies.filter((antibody) => antibody.incidentKey !== issue.key),
    );
};

export const findSingleResponders = async (): Promise<SingleResponder[]> => {
    const resolved = (await listIncidentIssues()).filter(
        (issue) => issue.fields.resolutiondate,
    );
    const incidents = await Promise.all(
        resolved.map(async (issue) => ({
            incidentKey: issue.key,
            component: componentOf(issue),
            events: await incidentEvents(issue, []),
        })),
    );
    return singleResponders(incidents);
};
