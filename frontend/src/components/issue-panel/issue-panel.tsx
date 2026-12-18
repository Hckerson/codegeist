export function IssuePanel({ issueKey }: { issueKey: string | null }) {
    return <section data-issue-key={issueKey ?? undefined} />;
}
