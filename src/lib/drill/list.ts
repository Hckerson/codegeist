import type { DrillSummary } from "../../../shared/drill";
import { DRILL_LIST_JQL, DRILL_LIST_LIMIT } from "../constants";
import { jiraAs, searchIssues } from "../sources/jira";
import type { JiraIssue } from "../sources/jira-schemas";
import { listDrillRecords, type DrillRecord } from "./store";

export const joinDrills = (
    issues: readonly JiraIssue[],
    records: readonly DrillRecord[],
): DrillSummary[] => {
    const byKey = new Map(records.map((record) => [record.drillKey, record]));
    return issues.flatMap((issue): DrillSummary[] => {
        const record = byKey.get(issue.key);
        if (!record) return [];
        return [
            {
                drillKey: issue.key,
                originalKey: record.originalKey,
                title: issue.fields.summary,
                startedAt: record.startedAt,
                status: issue.fields.resolutiondate ? "done" : "running",
                score: record.score ?? null,
            },
        ];
    });
};

export const listDrills = async (): Promise<DrillSummary[]> => {
    const [issues, records] = await Promise.all([
        searchIssues(jiraAs(), DRILL_LIST_JQL, DRILL_LIST_LIMIT),
        listDrillRecords(),
    ]);
    return joinDrills(issues, records);
};
