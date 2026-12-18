import { PERCENT } from "@/lib/constants";
import type { AntibodyMatch } from "@/lib/types/antibody";
import type { SingleResponder } from "@/lib/types/replay";
import { formatMoney } from "@/lib/utils/money";

export type MatchCard = {
    id: string;
    incidentKey: string;
    title: string;
    scorePercent: number;
    moneyLost: string[];
    timeToFixMinutes: number | null;
    rootCauseStep: string | null;
    firstChecks: string[];
    matchedOn: string[];
    sameComponent: boolean;
    singleResponder: string | null;
};

export const matchCards = (
    matches: readonly AntibodyMatch[],
    singleResponders: readonly SingleResponder[],
): MatchCard[] =>
    matches
        .toSorted((a, b) => b.score - a.score)
        .map(({ antibody, score, matchedSignals, matchedKeywords, sameComponent }) => ({
            id: antibody.id,
            incidentKey: antibody.incidentKey,
            title: antibody.title,
            scorePercent: Math.round(score * PERCENT),
            moneyLost: antibody.moneyLost.map((money) => formatMoney(money)),
            timeToFixMinutes: antibody.timeToFixMinutes,
            rootCauseStep: antibody.rootCauseStep,
            firstChecks: antibody.firstChecks,
            matchedOn: [...new Set([...matchedSignals, ...matchedKeywords])],
            sameComponent,
            singleResponder:
                singleResponders.find(
                    (responder) => responder.component === antibody.component,
                )?.displayName ?? null,
        }));
