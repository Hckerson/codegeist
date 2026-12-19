import { COMMON_COPY, PANEL_COPY, PERCENT } from "@/lib/constants";
import { initialsOf } from "@/lib/panel/initials";
import { rankMatches } from "@/lib/panel/rank";
import type { AntibodyMatch } from "@/lib/types/antibody";
import type { Severity, SingleResponder } from "@/lib/types/replay";
import { formatMoney } from "@/lib/utils/money";
import { antibodySeverity } from "@/lib/utils/severity";

export type PanelResponder = {
    initials: string;
    label: string;
};

export type PanelCard = {
    id: string;
    incidentKey: string;
    heading: string;
    title: string;
    scorePercent: number;
    scoreLabel: string;
    severity: Severity | null;
    moneyLost: string | null;
    timeToFix: string | null;
    rootCause: string | null;
    firstChecks: string[];
    matchedOn: string[];
    sameComponent: boolean;
    singleResponder: PanelResponder | null;
};

const responderFor = (
    component: string | null,
    responders: readonly SingleResponder[],
): PanelResponder | null => {
    const responder =
        component === null
            ? undefined
            : responders.find((r) => r.component === component);
    return responder
        ? {
              initials: initialsOf(responder.displayName),
              label: PANEL_COPY.singleResponder(responder.displayName),
          }
        : null;
};

const toCard = (
    match: AntibodyMatch,
    responders: readonly SingleResponder[],
): PanelCard => {
    const { antibody } = match;
    const scorePercent = Math.round(match.score * PERCENT);
    const money = antibody.moneyLost.map((m) => formatMoney(m));
    const rootCause = antibody.rootCauseStep?.trim() ?? "";
    return {
        id: antibody.id,
        incidentKey: antibody.incidentKey,
        heading: PANEL_COPY.matchTitle(antibody.incidentKey),
        title: antibody.title,
        scorePercent,
        scoreLabel: PANEL_COPY.scorePercent(scorePercent),
        severity: antibodySeverity(antibody),
        moneyLost: money.length > 0 ? money.join(PANEL_COPY.moneyJoin) : null,
        timeToFix:
            antibody.timeToFixMinutes === null
                ? null
                : COMMON_COPY.minutes(antibody.timeToFixMinutes),
        rootCause: rootCause === "" ? null : rootCause,
        firstChecks: antibody.firstChecks.filter((c) => c.trim() !== ""),
        matchedOn: [
            ...new Set([...match.matchedSignals, ...match.matchedKeywords]),
        ],
        sameComponent: match.sameComponent,
        singleResponder: responderFor(antibody.component, responders),
    };
};

export const panelCards = (
    matches: readonly AntibodyMatch[],
    responders: readonly SingleResponder[],
    issueKey: string | null,
): PanelCard[] =>
    rankMatches(matches, issueKey).map((match) => toCard(match, responders));
