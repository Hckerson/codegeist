export type SeedIncident = {
    id: string;
    title: string;
    component: string;
    description: string;
    tickets: readonly { summary: string; text: string }[];
    comments: readonly string[];
    rootCauseStep: string;
    firstChecks: readonly string[];
    fixMinutes: number;
};

export const SEED_INCIDENTS: readonly SeedIncident[] = [
    {
        id: "webhook-retry",
        title: "Customers charged twice after webhook retry storm",
        component: "Webhooks",
        description:
            "Card provider webhooks timed out and were retried; each retry captured the payment again.",
        tickets: [
            {
                summary: "Charged twice for my order",
                text: "I was charged twice for my order, ₦25,000 each time. Please refund.",
            },
            {
                summary: "Double debit on checkout",
                text: "Double debit on my card, ₦48,000 taken again after one checkout.",
            },
            {
                summary: "Duplicate charge, no reply",
                text: "Duplicate charge of ₦15,500. Still not refunded.",
            },
        ],
        comments: [
            "Webhook endpoint latency spiked, provider is retrying deliveries.",
            "Capture handler ignores the idempotency key on retries.",
            "Deployed idempotency check and refunded every duplicate capture.",
        ],
        rootCauseStep: "Webhook retry captured payment without idempotency key",
        firstChecks: [
            "Check webhook delivery retries on the provider dashboard",
            "Check idempotency keys on captures in the last hour",
            "Pause automatic captures",
        ],
        fixMinutes: 94,
    },
    {
        id: "refund-stuck",
        title: "Refunds stuck in pending after settlement batch change",
        component: "Refunds",
        description:
            "Refunds approved by support never left pending after the nightly settlement batch was moved.",
        tickets: [
            {
                summary: "Refund still pending after 5 days",
                text: "My refund of ₦60,000 is still pending after 5 days.",
            },
            {
                summary: "Refund not credited",
                text: "Refund for ₦32,000 shows approved but not credited to my account.",
            },
        ],
        comments: [
            "Settlement batch now runs before refund approvals are exported.",
            "Moved the refund export ahead of the settlement batch and replayed pending refunds.",
        ],
        rootCauseStep: "Refund export ran after the settlement batch cut-off",
        firstChecks: [
            "Check settlement batch run time against refund export",
            "Count refunds pending longer than 24 hours",
        ],
        fixMinutes: 210,
    },
    {
        id: "transfer-timeout",
        title: "Bank transfers debited but not credited after gateway timeout",
        component: "Transfers",
        description:
            "Transfers timed out at the gateway; customers were debited but the receiving account was not credited.",
        tickets: [
            {
                summary: "Debited but transfer failed",
                text: "I was debited ₦120,000 but the transfer failed and the receiver got nothing.",
            },
            {
                summary: "Money left my account, not credited",
                text: "₦75,000 left my account. Payment pending for hours, not credited.",
            },
            {
                summary: "Transfer timeout, where is my money",
                text: "Transfer of ₦40,000 timed out. Please reverse the debit.",
            },
        ],
        comments: [
            "Gateway timeout rate went from 0.5% to 18% after the connection pool change.",
            "Rolled back the pool size and ran reversals for every timed-out transfer.",
        ],
        rootCauseStep: "Gateway connection pool too small after config change",
        firstChecks: [
            "Check gateway timeout rate",
            "List transfers debited without a credit confirmation",
            "Run reversals for timed-out transfers",
        ],
        fixMinutes: 137,
    },
    {
        id: "chargeback-spike",
        title: "Chargeback spike from duplicate subscription renewals",
        component: "Subscriptions",
        description:
            "Subscription renewals ran twice after a scheduler restart, causing duplicate charges and chargebacks.",
        tickets: [
            {
                summary: "Renewal charged twice",
                text: "My subscription renewal charged twice, ₦9,900 each time.",
            },
            {
                summary: "Filed a chargeback for duplicate payment",
                text: "Duplicate payment of ₦19,800 for one month. I have filed a chargeback with my bank.",
            },
        ],
        comments: [
            "Scheduler restart re-ran the renewal job without a lock.",
            "Added a job lock and refunded duplicate renewals before more chargebacks landed.",
        ],
        rootCauseStep:
            "Renewal job ran twice after scheduler restart without a lock",
        firstChecks: [
            "Check renewal job runs since the last scheduler restart",
            "Refund duplicate renewals before chargebacks land",
        ],
        fixMinutes: 76,
    },
];
