import { describe, expect, it } from "vitest";
import { MOCK_MATCHES } from "@/lib/mocks/incidents";
import { panelCards } from "@/lib/panel/panel-card";
import { type PanelInputs, panelState } from "@/lib/panel/panel-state";

const cards = panelCards(MOCK_MATCHES, [], null);
const failure = new Error("boom");
const base: PanelInputs = {
    issueKey: "KAN-20",
    isPending: false,
    error: null,
    cards,
    replayError: null,
};

describe("panelState", () => {
    it("asks for an issue when there is none", () => {
        expect(panelState({ ...base, issueKey: null, error: failure })).toEqual(
            { kind: "noIssue" },
        );
    });

    it("loads while the match is pending", () => {
        expect(panelState({ ...base, isPending: true, cards: [] }).kind).toBe(
            "loading",
        );
    });

    it("shows the error with retry before anything else", () => {
        expect(panelState({ ...base, isPending: true, error: failure })).toEqual(
            { kind: "error", error: failure },
        );
    });

    it("says no match when the list is empty", () => {
        expect(panelState({ ...base, cards: [] })).toEqual({ kind: "noMatch" });
    });

    it("shows one card", () => {
        const one = panelState({ ...base, cards: cards.slice(0, 1) });
        expect(one).toMatchObject({ kind: "one", replayFailed: false });
    });

    it("shows several cards in rank order", () => {
        const several = panelState(base);
        expect(several.kind).toBe("several");
        if (several.kind !== "several") return;
        expect(several.cards.map((c) => c.incidentKey)).toEqual([
            "PAY-142",
            "PAY-118",
        ]);
    });

    it("flags a failed replay open without losing the cards", () => {
        expect(panelState({ ...base, replayError: failure })).toMatchObject({
            kind: "several",
            replayFailed: true,
        });
    });
});
