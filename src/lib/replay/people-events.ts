import type {
    Actor,
    Responder,
    TimelineEvent,
} from "../../../shared/replay";
import { CONFLUENCE_EDITOR_NAME, PEOPLE_LANE_COPY } from "../constants";
import type {
    GraphPerson,
    GraphWorkItem,
    TeamworkGraphSnapshot,
} from "../sources/teamwork-graph";

const actorOf = (person: GraphPerson | null | undefined): Actor | null =>
    person
        ? {
              accountId: person.accountId,
              displayName: person.name ?? person.accountId,
          }
        : null;

const isoOrNull = (value: string | null | undefined): string | null => {
    const time = value ? Date.parse(value) : Number.NaN;
    return Number.isNaN(time) ? null : new Date(time).toISOString();
};

const workItemEvents = (item: GraphWorkItem): TimelineEvent[] => {
    const shared = {
        lane: "people" as const,
        actor: actorOf(item.assignee),
        issueKey: item.key,
        url: item.webUrl ?? null,
        money: null,
    };
    const title = item.summary ? `${item.key}: ${item.summary}` : item.key;
    const linkedAt = isoOrNull(item.createdAt);
    const resolvedAt = isoOrNull(item.resolvedAt);
    return [
        ...(linkedAt
            ? [
                  {
                      ...shared,
                      id: `tg-link-${item.key}`,
                      at: linkedAt,
                      kind: "link" as const,
                      summary: `${PEOPLE_LANE_COPY.linkedWork} ${title}`,
                  },
              ]
            : []),
        ...(resolvedAt
            ? [
                  {
                      ...shared,
                      id: `tg-resolved-${item.key}`,
                      at: resolvedAt,
                      kind: "resolved" as const,
                      summary: `${PEOPLE_LANE_COPY.linkedResolved} ${title}`,
                  },
              ]
            : []),
    ];
};

const teamEvents = (
    responders: readonly Responder[],
    snapshot: TeamworkGraphSnapshot,
): TimelineEvent[] =>
    responders.flatMap((responder) => {
        const teams = (snapshot.teamsByAccount[responder.accountId] ?? [])
            .map((team) => team.displayName)
            .filter((name): name is string => Boolean(name));
        return teams.length > 0
            ? [
                  {
                      id: `tg-team-${responder.accountId}`,
                      at: responder.firstActionAt,
                      lane: "people" as const,
                      kind: "joined" as const,
                      actor: {
                          accountId: responder.accountId,
                          displayName: responder.displayName,
                      },
                      summary: `${responder.displayName} ${PEOPLE_LANE_COPY.joinedFrom} ${teams.join(", ")}`,
                      issueKey: null,
                      url: null,
                      money: null,
                  },
              ]
            : [];
    });

export const peopleEvents = (
    snapshot: TeamworkGraphSnapshot,
    responders: readonly Responder[],
): TimelineEvent[] => [
    ...snapshot.linkedWork.flatMap(workItemEvents),
    ...teamEvents(responders, snapshot),
];

export const withContributorNames = (
    events: readonly TimelineEvent[],
    contributors: readonly GraphPerson[],
): TimelineEvent[] => {
    const names = new Map(
        contributors.flatMap((person) =>
            person.name ? [[person.accountId, person.name] as const] : [],
        ),
    );
    return events.map((event) => {
        const name = event.actor ? names.get(event.actor.accountId) : undefined;
        return event.actor &&
            name &&
            event.actor.displayName === CONFLUENCE_EDITOR_NAME
            ? { ...event, actor: { ...event.actor, displayName: name } }
            : event;
    });
};
