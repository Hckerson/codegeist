import { describe, expect, it } from "vitest";
import type { TimelineEvent } from "../../../shared/replay";
import { MS_PER_MINUTE } from "../constants";
import { SEED_INCIDENTS } from "./seed-data";
import { scriptClock, scriptedEvents, scriptedResolvedAt } from "./seed-script";

const [seed] = SEED_INCIDENTS;
if (!seed) {
    throw new Error("SEED_INCIDENTS is empty");
}
const created = "2026-12-18T19:00:15.000Z";
const startMs = Date.parse(created);
const at = (seconds: number): string =>
    new Date(startMs + seconds * 1000).toISOString();
const fixAt = new Date(startMs + seed.fixMinutes * MS_PER_MINUTE).toISOString();

const seeded = {
    key: "KAN-1",
    fields: {
        created,
        resolutiondate: at(8),
        labels: ["black-box-incident", `bb-seed-${seed.id}`],
    },
};

const event = (
    id: string,
    seconds: number,
    kind: TimelineEvent["kind"],
    lane: TimelineEvent["lane"] = "jira",
    issueKey = "KAN-1",
): TimelineEvent => ({
    id,
    at: at(seconds),
    lane,
    kind,
    actor: null,
    summary: id,
    issueKey,
    url: null,
    money: null,
});

const burst = [
    event("open", 0, "created"),
    event("ticket-a", 1, "money", "money", "KAN-5"),
    event("comment-a", 3, "comment"),
    event("comment-b", 5, "comment"),
    event("resolved", 8, "resolved"),
    event("runbook", 40, "page-version", "confluence", "KAN-1"),
];

describe("scripted seed time", () => {
    it("resolves a seeded incident at its scripted fix time", () => {
        expect(scriptedResolvedAt(seeded)).toBe(fixAt);
    });

    it("resolves a seeded incident even without a Jira resolution", () => {
        expect(
            scriptedResolvedAt({
                ...seeded,
                fields: { ...seeded.fields, resolutiondate: null },
            }),
        ).toBe(fixAt);
    });

    it("leaves incidents without a seed label alone", () => {
        const plain = { ...seeded, fields: { ...seeded.fields, labels: [] } };
        expect(scriptedResolvedAt(plain)).toBeNull();
        expect(scriptedEvents(plain, burst)).toEqual(burst);
        expect(scriptClock(plain, burst)(at(3))).toBe(at(3));
    });

    it("pins opened at zero, resolved at the fix and spaces the rest", () => {
        const scripted = scriptedEvents(seeded, burst);
        const byId = new Map(scripted.map((e) => [e.id, e.at]));
        const slot = (seed.fixMinutes * MS_PER_MINUTE) / 5;
        expect(byId.get("open")).toBe(created);
        expect(byId.get("resolved")).toBe(fixAt);
        expect(byId.get("ticket-a")).toBe(
            new Date(startMs + slot).toISOString(),
        );
        expect(byId.get("runbook")).toBe(
            new Date(startMs + 4 * slot).toISOString(),
        );
        expect(scripted.at(-1)?.id).toBe("resolved");
    });

    it("keeps events after the burst at their real time", () => {
        const late = event("late", 2 * 3600, "comment");
        const scripted = scriptedEvents(seeded, [...burst, late]);
        expect(scripted.at(-1)).toEqual(late);
    });

    it("maps real burst times onto the scripted window for graph events", () => {
        const clock = scriptClock(seeded, burst);
        expect(clock(created)).toBe(created);
        expect(clock(at(40))).toBe(fixAt);
        expect(Date.parse(clock(at(20)))).toBeLessThan(Date.parse(fixAt));
        expect(clock(at(2 * 3600))).toBe(at(2 * 3600));
    });
});
