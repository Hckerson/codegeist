import type { AntibodyMatch } from "@/lib/types/antibody";

const byRank = (a: AntibodyMatch, b: AntibodyMatch) =>
    b.score - a.score ||
    Number(b.sameComponent) - Number(a.sameComponent) ||
    Date.parse(b.antibody.createdAt) - Date.parse(a.antibody.createdAt) ||
    a.antibody.incidentKey.localeCompare(b.antibody.incidentKey);

export const rankMatches = (
    matches: readonly AntibodyMatch[],
    issueKey: string | null,
): AntibodyMatch[] => {
    const best = new Map<string, AntibodyMatch>();
    for (const match of matches.toSorted(byRank)) {
        const key = match.antibody.incidentKey;
        if (key === issueKey || best.has(key)) continue;
        best.set(key, match);
    }
    return [...best.values()];
};
