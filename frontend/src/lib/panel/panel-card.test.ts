import { describe, expect, it } from "vitest";
import { MOCK_MATCHES, MOCK_SINGLE_RESPONDERS } from "@/lib/mocks/incidents";
import { initialsOf } from "@/lib/panel/initials";
import { panelCards } from "@/lib/panel/panel-card";

const [best] = MOCK_MATCHES;
if (!best) throw new Error("fixture");

describe("panelCards", () => {
    it("builds the full card for a strong match", () => {
        const [card] = panelCards(MOCK_MATCHES, MOCK_SINGLE_RESPONDERS, null);
        expect(card).toMatchObject({
            incidentKey: "PAY-142",
            heading: "This looks like PAY-142 again",
            scorePercent: 86,
            scoreLabel: "86% match",
            severity: "high",
            moneyLost: "₦2,146,000.00",
            timeToFix: "122 min",
            rootCause: "Webhook retry fired before the ack was stored",
            sameComponent: true,
            singleResponder: {
                initials: "TB",
                label: "Only Tunde Bakare has fixed this before",
            },
        });
        expect(card?.firstChecks).toHaveLength(3);
        expect(card?.matchedOn).toEqual([
            "charged twice",
            "webhook retry",
            "card",
            "duplicate",
        ]);
    });

    it("hides what the antibody does not know", () => {
        const [, card] = panelCards(MOCK_MATCHES, MOCK_SINGLE_RESPONDERS, null);
        expect(card).toMatchObject({
            rootCause: null,
            firstChecks: [],
            sameComponent: false,
            singleResponder: null,
        });
    });

    it("gives no severity chip or time without a fix time", () => {
        const open = {
            ...best,
            antibody: {
                ...best.antibody,
                timeToFixMinutes: null,
                moneyLost: [],
                rootCauseStep: "  ",
            },
        };
        const [card] = panelCards([open], [], null);
        expect(card).toMatchObject({
            severity: null,
            timeToFix: null,
            moneyLost: null,
            rootCause: null,
            singleResponder: null,
        });
    });

    it("joins money lost across currencies", () => {
        const mixed = {
            ...best,
            antibody: {
                ...best.antibody,
                moneyLost: [
                    ...best.antibody.moneyLost,
                    { amountMinor: 12_500, currency: "USD" },
                ],
            },
        };
        const [card] = panelCards([mixed], [], null);
        expect(card?.moneyLost).toBe("₦2,146,000.00 + $125.00");
    });

    it("dedupes matched-on chips", () => {
        const echo = { ...best, matchedKeywords: ["charged twice", "card"] };
        const [card] = panelCards([echo], [], null);
        expect(card?.matchedOn).toEqual([
            "charged twice",
            "webhook retry",
            "card",
        ]);
    });
});

describe("initialsOf", () => {
    it.each([
        ["Tunde Bakare", "TB"],
        ["  ada  lovelace byron ", "AB"],
        ["Cher", "C"],
        ["", ""],
    ])("%s → %s", (name, initials) => {
        expect(initialsOf(name)).toBe(initials);
    });
});
