import { describe, expect, it } from "vitest";
import type { TimelineEvent } from "../../../shared/replay";
import { CONFLUENCE_EDITOR_NAME } from "../constants";
import { withKnownNames } from "./known-names";

const event = (
    id: string,
    accountId: string,
    displayName: string,
): TimelineEvent => ({
    id,
    at: "2026-12-18T14:00:00.000Z",
    lane: id.startsWith("pv-") ? "confluence" : "jira",
    kind: id.startsWith("pv-") ? "page-version" : "comment",
    actor: { accountId, displayName },
    summary: id,
    issueKey: null,
    url: null,
    money: null,
});

const namesOf = (events: readonly TimelineEvent[]) =>
    events.map((item) => item.actor?.displayName);

describe("withKnownNames", () => {
    it("names a page editor from Jira's user record", () => {
        const events = [event("pv-9-2", "ada", CONFLUENCE_EDITOR_NAME)];
        expect(namesOf(withKnownNames(events, { ada: "Ada Obi" }))).toEqual([
            "Ada Obi",
        ]);
    });

    it("falls back to the name the same person has on other events", () => {
        const events = [
            event("pv-9-2", "ada", CONFLUENCE_EDITOR_NAME),
            event("c-1", "ada", "Ada"),
        ];
        expect(namesOf(withKnownNames(events, {}))).toEqual(["Ada", "Ada"]);
    });

    it("keeps the placeholder when no name is known", () => {
        const events = [event("pv-9-2", "ghost", CONFLUENCE_EDITOR_NAME)];
        expect(namesOf(withKnownNames(events, {}))).toEqual([
            CONFLUENCE_EDITOR_NAME,
        ]);
    });

    it("prefers the live name over the name stored on the event", () => {
        const events = [event("c-1", "ada", "ada-old")];
        expect(namesOf(withKnownNames(events, { ada: "Ada Obi" }))).toEqual([
            "Ada Obi",
        ]);
    });

    it("keeps the stored name when the lookup returns nothing", () => {
        const events = [event("c-1", "ada", "Ada")];
        expect(namesOf(withKnownNames(events, {}))).toEqual(["Ada"]);
    });

    it("never gives a real name another event's name", () => {
        const events = [
            event("c-1", "ada", "Ada"),
            event("c-2", "ada", "Ada Obi"),
        ];
        expect(namesOf(withKnownNames(events, {}))).toEqual(["Ada", "Ada Obi"]);
    });
});
