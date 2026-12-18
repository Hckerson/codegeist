import { z } from "zod";
import { STATUS_CATEGORIES } from "../constants";

export const stepActionSchema = z.discriminatedUnion("kind", [
    z.object({
        kind: z.literal("ticket"),
        summary: z.string().min(1),
        text: z.string(),
    }),
    z.object({ kind: z.literal("comment"), text: z.string().min(1) }),
    z.object({
        kind: z.literal("transition"),
        category: z.enum([
            STATUS_CATEGORIES.inProgress,
            STATUS_CATEGORIES.done,
        ]),
    }),
]);

export type StepAction = z.infer<typeof stepActionSchema>;

export type ScenarioStep = {
    atSeconds: number;
    actor: number;
    action: StepAction;
};

export type Scenario = {
    title: string;
    component: string;
    description: string;
    steps: readonly ScenarioStep[];
};

const ticket = (
    atSeconds: number,
    actor: number,
    summary: string,
    text: string,
): ScenarioStep => ({
    atSeconds,
    actor,
    action: { kind: "ticket", summary, text },
});

const comment = (
    atSeconds: number,
    actor: number,
    text: string,
): ScenarioStep => ({ atSeconds, actor, action: { kind: "comment", text } });

const transition = (
    atSeconds: number,
    actor: number,
    category: (typeof STATUS_CATEGORIES)[keyof typeof STATUS_CATEGORIES],
): ScenarioStep => ({
    atSeconds,
    actor,
    action: { kind: "transition", category },
});

export const STAGE_SCENARIO: Scenario = {
    title: "Customers charged twice after card payment webhook retries",
    component: "Webhooks",
    description:
        "Support is seeing duplicate card charges. Payment provider webhooks are being retried and orders are captured more than once.",
    steps: [
        ticket(
            60,
            1,
            "I was charged twice for one order",
            "My card was charged twice for order 88213, ₦18,500 each time. Please refund the extra charge.",
        ),
        ticket(
            240,
            2,
            "Double debit on my account",
            "I got two debit alerts of ₦42,000 for the same checkout. This is the second time this week.",
        ),
        comment(
            360,
            0,
            "Looking into it. Seeing a spike of webhook deliveries from the card provider in the last 10 minutes.",
        ),
        transition(420, 0, STATUS_CATEGORIES.inProgress),
        ticket(
            600,
            1,
            "Duplicate charge on subscription renewal",
            "Subscription renewal charged twice, ₦9,900 taken two times. Please reverse one.",
        ),
        comment(
            780,
            1,
            "Provider dashboard shows our webhook endpoint timing out, so they retry. Each retry creates a new capture.",
        ),
        ticket(
            960,
            2,
            "Charged twice, still no refund",
            "Charged twice for my order, ₦65,000 each. Nobody has replied and the money is still gone.",
        ),
        comment(
            1140,
            2,
            "Confirmed: the capture handler does not check the idempotency key on retried webhooks. Runbook step 3 says to pause captures first.",
        ),
        comment(
            1320,
            0,
            "Paused automatic captures and deployed the idempotency check on the webhook handler. Retries are now ignored.",
        ),
        ticket(
            1440,
            1,
            "Was I charged twice?",
            "I see two pending charges of ₦12,000. Will one be reversed?",
        ),
        comment(
            1620,
            1,
            "Refunds issued for every duplicate capture since the spike started. Customers notified.",
        ),
        transition(1800, 0, STATUS_CATEGORIES.done),
    ],
};
