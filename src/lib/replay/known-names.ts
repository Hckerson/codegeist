import type { TimelineEvent } from "../../../shared/replay";
import { CONFLUENCE_EDITOR_NAME } from "../constants";
import { getUserNames, jiraAs } from "../sources/jira";
import { mergeTimeline } from "../timeline/merge";

const eventNames = (events: readonly TimelineEvent[]): Map<string, string> => {
    const names = new Map<string, string>();
    for (const { actor } of events) {
        if (
            actor &&
            actor.displayName !== CONFLUENCE_EDITOR_NAME &&
            actor.displayName !== "" &&
            !names.has(actor.accountId)
        ) {
            names.set(actor.accountId, actor.displayName);
        }
    }
    return names;
};

export const withKnownNames = (
    events: readonly TimelineEvent[],
    jiraNames: Readonly<Record<string, string>>,
): TimelineEvent[] => {
    const fromEvents = eventNames(events);
    return events.map((event) => {
        if (!event.actor) {
            return event;
        }
        const placeholder = event.actor.displayName === CONFLUENCE_EDITOR_NAME;
        const name =
            jiraNames[event.actor.accountId] ??
            (placeholder ? fromEvents.get(event.actor.accountId) : undefined);
        return name && name !== event.actor.displayName
            ? { ...event, actor: { ...event.actor, displayName: name } }
            : event;
    });
};

export const withJiraNames = async (
    events: TimelineEvent[],
): Promise<TimelineEvent[]> => {
    const actors = events.flatMap((event) =>
        event.actor ? [event.actor.accountId] : [],
    );
    if (actors.length === 0) {
        return events;
    }
    const names = await getUserNames(jiraAs(), actors).catch(
        (): Record<string, string> => ({}),
    );
    return withKnownNames(events, names);
};

export const namedTimeline = async (
    parts: Parameters<typeof mergeTimeline>[0],
): Promise<TimelineEvent[]> => withJiraNames(mergeTimeline(parts));
