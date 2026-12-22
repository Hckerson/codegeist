import type {
    Responder,
    SingleResponder,
    TimelineEvent,
} from "../../../shared/replay";
import { APP_EVENT_ID_PREFIX } from "../constants";

const RESPONDER_LANES: ReadonlySet<TimelineEvent["lane"]> = new Set([
    "jira",
    "confluence",
]);

const isResponse = (event: TimelineEvent): boolean =>
    event.actor !== null &&
    event.kind !== "created" &&
    !event.id.startsWith(APP_EVENT_ID_PREFIX) &&
    RESPONDER_LANES.has(event.lane);

export const respondersOf = (events: readonly TimelineEvent[]): Responder[] => {
    const byAccount = new Map<string, Responder>();
    for (const event of events) {
        if (!isResponse(event) || !event.actor) {
            continue;
        }
        const known = byAccount.get(event.actor.accountId);
        byAccount.set(
            event.actor.accountId,
            known
                ? {
                      ...known,
                      actionCount: known.actionCount + 1,
                      firstActionAt:
                          Date.parse(event.at) < Date.parse(known.firstActionAt)
                              ? event.at
                              : known.firstActionAt,
                  }
                : {
                      accountId: event.actor.accountId,
                      displayName: event.actor.displayName,
                      actionCount: 1,
                      firstActionAt: event.at,
                  },
        );
    }
    return [...byAccount.values()].sort(
        (a, b) =>
            b.actionCount - a.actionCount ||
            Date.parse(a.firstActionAt) - Date.parse(b.firstActionAt),
    );
};

export type ResolvedIncident = {
    incidentKey: string;
    component: string | null;
    events: readonly TimelineEvent[];
};

export const singleResponders = (
    incidents: readonly ResolvedIncident[],
): SingleResponder[] => {
    const byComponent = new Map<
        string,
        { people: Map<string, string>; incidentKeys: string[] }
    >();
    for (const incident of incidents) {
        if (!incident.component) {
            continue;
        }
        const entry = byComponent.get(incident.component) ?? {
            people: new Map<string, string>(),
            incidentKeys: [],
        };
        entry.incidentKeys.push(incident.incidentKey);
        for (const responder of respondersOf(incident.events)) {
            entry.people.set(responder.accountId, responder.displayName);
        }
        byComponent.set(incident.component, entry);
    }

    return [...byComponent].flatMap(([component, entry]) => {
        const [only, ...others] = [...entry.people];
        return only && others.length === 0
            ? [
                  {
                      component,
                      accountId: only[0],
                      displayName: only[1],
                      incidentKeys: entry.incidentKeys,
                  },
              ]
            : [];
    });
};
