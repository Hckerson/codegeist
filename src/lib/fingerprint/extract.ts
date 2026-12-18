import type { Antibody } from "../../../shared/antibody";
import { ANTIBODY_KEYWORD_LIMIT } from "../constants";
import { durationMinutes, parseAmounts, totalsByCurrency } from "../money";
import { keywordsOf, signalsIn } from "../text";

export type ResolvedIncidentInput = {
    id: string;
    createdAt: string;
    incidentKey: string;
    title: string;
    component: string | null;
    texts: readonly string[];
    rootCauseStep: string | null;
    firstChecks: readonly string[];
    startedAt: string;
    resolvedAt: string | null;
};

export const extractAntibody = (input: ResolvedIncidentInput): Antibody => {
    const corpus = [input.title, ...input.texts];
    return {
        id: input.id,
        incidentKey: input.incidentKey,
        title: input.title,
        component: input.component,
        signals: [...new Set(corpus.flatMap(signalsIn))],
        keywords: keywordsOf(corpus, ANTIBODY_KEYWORD_LIMIT),
        rootCauseStep: input.rootCauseStep,
        firstChecks: [...input.firstChecks],
        moneyLost: totalsByCurrency(corpus.flatMap(parseAmounts)),
        timeToFixMinutes: input.resolvedAt
            ? durationMinutes(input.startedAt, input.resolvedAt)
            : null,
        createdAt: input.createdAt,
    };
};
