import type { Antibody, AntibodyMatch } from "../../../shared/antibody";
import { GENERIC_SIGNALS, MATCH_THRESHOLD, MATCH_WEIGHTS } from "../constants";
import { keywordsOf, normalize, signalsIn } from "../text";

const SCORE_PRECISION = 1000;
const TICKET_KEYWORD_LIMIT = 200;

export type TicketInput = {
    text: string;
    component: string | null;
};

const overlap = (matched: number, a: number, b: number): number => {
    const smaller = Math.min(a, b);
    return smaller === 0 ? 0 : Math.min(1, matched / smaller);
};

const specific = (signals: readonly string[]): string[] =>
    signals.filter((signal) => !GENERIC_SIGNALS.has(signal));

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
            overlap(
                specific(matchedSignals).length,
                specific(antibody.signals).length,
                specific([...ticketSignals]).length,
            ) +
        MATCH_WEIGHTS.keywords *
            overlap(
                matchedKeywords.length,
                antibody.keywords.length,
                ticketKeywords.size,
            ) +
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
