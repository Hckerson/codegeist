import { describe, expect, it } from "vitest";
import type { Antibody } from "../../../shared/antibody";
import { keywordsOf, signalsIn } from "../text";
import { extractAntibody } from "./extract";
import { matchAntibodies, scoreAntibody } from "./match";

const incident = {
    id: "ab-1",
    createdAt: "2026-12-18T17:00:00Z",
    incidentKey: "PAY-7",
    title: "Customers charged twice after webhook retry",
    component: "Webhooks",
    texts: [
        "I was charged twice for my order, ₦5,000 each time",
        "Double debit on my card, ₦5,000 taken again. Please refund",
        "Webhook retried without idempotency key, payment captured twice",
    ],
    rootCauseStep: "Webhook retry without idempotency key",
    firstChecks: ["Check webhook retry logs", "Check idempotency keys"],
    startedAt: "2026-12-18T14:00:00Z",
    resolvedAt: "2026-12-18T16:12:00Z",
};

describe("text signals", () => {
    it("finds payment signals regardless of case and punctuation", () => {
        expect(signalsIn("CHARGED TWICE!! need a Refund.")).toEqual([
            "charged twice",
            "refund",
        ]);
    });

    it("does not match a signal inside a longer word", () => {
        expect(signalsIn("refunds are slow")).toEqual([]);
    });

    it("ranks keywords by frequency and drops stopwords and numbers", () => {
        expect(
            keywordsOf(["the order failed", "order 123 failed again"], 2),
        ).toEqual(["failed", "order"]);
    });
});

describe("extractAntibody", () => {
    const antibody = extractAntibody(incident);

    it("captures signals, money lost and time to fix", () => {
        expect(antibody.signals).toEqual(
            expect.arrayContaining([
                "charged twice",
                "double debit",
                "refund",
                "webhook",
                "idempotency",
            ]),
        );
        expect(antibody.moneyLost).toEqual([
            { currency: "NGN", amountMinor: 1_000_000 },
        ]);
        expect(antibody.timeToFixMinutes).toBe(132);
        expect(antibody.keywords.length).toBeGreaterThan(0);
    });

    it("leaves time to fix empty for an unresolved incident", () => {
        expect(
            extractAntibody({ ...incident, resolvedAt: null }).timeToFixMinutes,
        ).toBeNull();
    });
});

describe("matching", () => {
    const antibody: Antibody = extractAntibody(incident);
    const unrelated: Antibody = extractAntibody({
        ...incident,
        id: "ab-2",
        incidentKey: "OPS-3",
        title: "Dashboard fonts render blurry",
        component: "Frontend",
        texts: ["Fonts look blurry on the analytics dashboard"],
    });

    it("recognises a repeat of the incident", () => {
        const [best, ...rest] = matchAntibodies(
            {
                text: "Customer says they were charged twice, asking for a refund",
                component: "webhooks",
            },
            [unrelated, antibody],
        );
        expect(best?.antibody.incidentKey).toBe("PAY-7");
        expect(best?.sameComponent).toBe(true);
        expect(best?.matchedSignals).toEqual(
            expect.arrayContaining(["charged twice", "refund"]),
        );
        expect(rest).toEqual([]);
    });

    it("keeps scores between 0 and 1", () => {
        const match = scoreAntibody(
            { text: incident.texts.join(" "), component: "Webhooks" },
            antibody,
        );
        expect(match.score).toBeGreaterThan(0.5);
        expect(match.score).toBeLessThanOrEqual(1);
    });

    it("returns nothing below the threshold", () => {
        expect(
            matchAntibodies(
                { text: "Please update my profile photo", component: null },
                [antibody],
            ),
        ).toEqual([]);
    });
});
