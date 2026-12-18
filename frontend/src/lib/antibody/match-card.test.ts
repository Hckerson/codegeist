import { describe, expect, it } from "vitest";
import { matchCards } from "@/lib/antibody/match-card";
import { MOCK_MATCHES, MOCK_SINGLE_RESPONDERS } from "@/lib/mocks/incidents";

const [best] = MOCK_MATCHES;
if (!best) throw new Error("fixture");

describe("matchCards", () => {
    it("builds a card with the single responder for the component", () => {
        const [card] = matchCards(MOCK_MATCHES, MOCK_SINGLE_RESPONDERS);
        expect(card).toMatchObject({
            incidentKey: "PAY-142",
            scorePercent: 86,
            timeToFixMinutes: 122,
            singleResponder: "Tunde Bakare",
            sameComponent: true,
        });
        expect(card?.moneyLost[0]).toBe("₦2,146,000.00");
        expect(card?.matchedOn).toEqual([
            "charged twice",
            "webhook retry",
            "card",
            "duplicate",
        ]);
    });

    it("keeps every backend match, sorted by score", () => {
        const weak = { ...best, score: 0.2 };
        const strong = {
            ...best,
            score: 0.95,
            antibody: { ...best.antibody, id: "strong", component: "payouts" },
        };
        const cards = matchCards([best, weak, strong], MOCK_SINGLE_RESPONDERS);
        expect(cards.map((card) => [card.id, card.scorePercent])).toEqual([
            ["strong", 95],
            [best.antibody.id, 86],
            [best.antibody.id, 20],
        ]);
        expect(cards[0]?.singleResponder).toBeNull();
    });
});
