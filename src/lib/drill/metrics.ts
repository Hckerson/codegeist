import type { ResponseMetrics } from "../../../shared/drill";
import { exposureOf, parseAmounts } from "../money";
import { incidentEvents, linkedTickets } from "../replay/build";
import { issueText } from "../replay/jira-events";
import type { JiraIssue } from "../sources/jira-schemas";
import { scriptedEvents, scriptedResolvedAt } from "../staging/seed-script";
import { responseMetrics } from "./score";

const iso = (value: string): string => new Date(value).toISOString();

export const metricsOf = async (issue: JiraIssue): Promise<ResponseMetrics> => {
    const tickets = await linkedTickets(issue.key);
    const events = scriptedEvents(issue, await incidentEvents(issue, tickets));
    const startedAt = iso(issue.fields.created);
    const endedAt =
        scriptedResolvedAt(issue) ??
        (issue.fields.resolutiondate
            ? iso(issue.fields.resolutiondate)
            : new Date().toISOString());
    const [exposure] = exposureOf(
        [issue, ...tickets].flatMap((item) => parseAmounts(issueText(item))),
        startedAt,
        endedAt,
    );
    return responseMetrics(events, startedAt, exposure ?? null);
};
