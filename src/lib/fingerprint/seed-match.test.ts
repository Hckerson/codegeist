import { describe, expect, it } from "vitest";
import type { Antibody } from "../../../shared/antibody";
import { SEED_INCIDENTS } from "../staging/seed-data";
import { extractAntibody } from "./extract";
import { matchAntibodies } from "./match";

const AT = "2026-12-18T14:00:00.000Z";

const antibodies: Antibody[] = SEED_INCIDENTS.map((seed) =>
    extractAntibody({
        id: seed.id,
        createdAt: AT,
        incidentKey: seed.id,
        title: seed.title,
        component: seed.component,
        texts: [
            seed.description,
            ...seed.tickets.map(
                (ticket) => `${ticket.summary}\n${ticket.text}`,
            ),
            ...seed.comments,
        ],
        rootCauseStep: seed.rootCauseStep,
        firstChecks: seed.firstChecks,
        startedAt: AT,
        resolvedAt: "2026-12-18T15:00:00.000Z",
    }),
);

const bestFor = (text: string, component: string | null) =>
    matchAntibodies({ text, component }, antibodies)[0]?.antibody.incidentKey;

describe("matching across the seeded incidents", () => {
    it.each(
        SEED_INCIDENTS.flatMap((seed) =>
            seed.tickets.map(
                (ticket) =>
                    [
                        seed.id,
                        ticket.summary,
                        ticket.text,
                        seed.component,
                    ] as const,
            ),
        ),
    )(
        '%s: "%s" ranks its own incident first',
        (id, summary, text, component) => {
            expect(bestFor(`${summary}\n${text}`, component)).toBe(id);
        },
    );

    it("recognises a short customer question as a double charge", () => {
        expect(
            bestFor(
                "Was I charged twice?\nI see two pending charges of ₦12,000. Will one be reversed?",
                null,
            ),
        ).toBe("webhook-retry");
    });

    it("does not match a double-charge incident on a generic word alone", () => {
        const keys = (text: string) =>
            matchAntibodies({ text, component: null }, antibodies).map(
                (match) => match.antibody.incidentKey,
            );
        expect(keys("I want a refund")).not.toContain("webhook-retry");
        expect(keys("The request hit a timeout")).not.toContain(
            "webhook-retry",
        );
    });
});
