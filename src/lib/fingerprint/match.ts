import type { Antibody, AntibodyMatch } from "../../../shared/antibody";
import { MATCH_THRESHOLD, MATCH_WEIGHTS } from "../constants";
import { keywordsOf, normalize, signalsIn } from "../text";

const SCORE_PRECISION = 1000;
const TICKET_KEYWORD_LIMIT = 200;

export type TicketInput = {
    text: string;
    component: string | null;
};

const share = (part: number, whole: number): number =>
    whole === 0 ? 0 : part / whole;

const sameComponent = (a: string | null, b: string | null): boolean =>
    a !== null && b !== null && normalize(a) === normalize(b);

export const scoreAntibody = (
    ticket: TicketInput,
    antibody: Antibody,
): AntibodyMatch => {
    const ticketSignals = new Set(signalsIn(ticket.text));
    const ticketKeywords = new Set(
        keywordsOf([ticket.text], TICKET_KEYWORD_LIMIT),
    );
    const matchedSignals = antibody.signals.filter((s) => ticketSignals.has(s));
    const matchedKeywords = antibody.keywords.filter((k) =>
        ticketKeywords.has(k),
    );
    const component = sameComponent(ticket.component, antibody.component);
    const raw =
        MATCH_WEIGHTS.signals *
            share(matchedSignals.length, antibody.signals.length) +
        MATCH_WEIGHTS.keywords *
            share(matchedKeywords.length, antibody.keywords.length) +
        MATCH_WEIGHTS.component * (component ? 1 : 0);

    return {
        antibody,
        score: Math.round(raw * SCORE_PRECISION) / SCORE_PRECISION,
        matchedSignals,
        matchedKeywords,
        sameComponent: component,
    };
};

export const matchAntibodies = (
    ticket: TicketInput,
    antibodies: readonly Antibody[],
    threshold: number = MATCH_THRESHOLD,
): AntibodyMatch[] =>
    antibodies
        .map((antibody) => scoreAntibody(ticket, antibody))
        .filter((match) => match.score >= threshold)
        .sort((a, b) => b.score - a.score);
