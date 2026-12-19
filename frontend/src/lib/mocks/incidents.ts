import type { AntibodyMatch } from "@/lib/types/antibody";
import type { IncidentSummary, SingleResponder } from "@/lib/types/replay";
import {
    MOCK_CURRENCY,
    MOCK_INCIDENT_KEY,
    MOCK_PEOPLE,
} from "@/lib/mocks/people";
import { MOCK_REPLAY } from "@/lib/mocks/replay";

export const MOCK_INCIDENTS: IncidentSummary[] = [
    {
        incidentKey: MOCK_INCIDENT_KEY,
        title: MOCK_REPLAY.title,
        component: "card-checkout",
        startedAt: MOCK_REPLAY.startedAt,
        resolvedAt: MOCK_REPLAY.resolvedAt,
        status: MOCK_REPLAY.status,
        exposure: MOCK_REPLAY.exposure,
        hasAntibody: true,
    },
    {
        incidentKey: "PAY-118",
        title: "Bank transfer payouts stuck in pending",
        component: "payouts",
        startedAt: "2026-11-27T14:20:00+01:00",
        resolvedAt: "2026-11-27T17:05:00+01:00",
        status: { name: "Done", category: "done" },
        exposure: [
            {
                currency: MOCK_CURRENCY,
                totalMinor: 930_000_000,
                perHourMinor: 338_180_000,
            },
        ],
        hasAntibody: true,
    },
    {
        incidentKey: "PAY-157",
        title: "Test payments booked as revenue",
        component: "ledger",
        startedAt: "2026-12-17T10:45:00+01:00",
        resolvedAt: null,
        status: { name: "In Progress", category: "indeterminate" },
        exposure: [
            {
                currency: MOCK_CURRENCY,
                totalMinor: 56_000_000,
                perHourMinor: 12_000_000,
            },
        ],
        hasAntibody: false,
    },
];

export const MOCK_PANEL_ISSUE_KEY = "PAY-160";

export const MOCK_MATCHES: AntibodyMatch[] = [
    {
        antibody: {
            id: "antibody-pay-142",
            incidentKey: MOCK_INCIDENT_KEY,
            title: MOCK_REPLAY.title,
            component: "card-checkout",
            signals: ["charged twice", "duplicate charge", "webhook retry"],
            keywords: ["card", "checkout", "duplicate", "refund"],
            rootCauseStep: "Webhook retry fired before the ack was stored",
            firstChecks: [
                "Check the webhook ack store for missing idempotency keys",
                "Pause card gateway retries",
                "Count duplicates in the last hour and queue refunds",
            ],
            moneyLost: [{ amountMinor: 214_600_000, currency: MOCK_CURRENCY }],
            timeToFixMinutes: 122,
            createdAt: "2026-12-11T11:20:00+01:00",
        },
        score: 0.86,
        matchedSignals: ["charged twice", "webhook retry"],
        matchedKeywords: ["card", "duplicate"],
        sameComponent: true,
    },
    {
        antibody: {
            id: "antibody-pay-118",
            incidentKey: "PAY-118",
            title: "Bank transfer payouts stuck in pending",
            component: "payouts",
            signals: ["payment pending", "settlement"],
            keywords: ["transfer", "pending", "payout"],
            rootCauseStep: null,
            firstChecks: [],
            moneyLost: [{ amountMinor: 930_000_000, currency: MOCK_CURRENCY }],
            timeToFixMinutes: 165,
            createdAt: "2026-11-27T17:30:00+01:00",
        },
        score: 0.31,
        matchedSignals: ["payment pending"],
        matchedKeywords: ["pending"],
        sameComponent: false,
    },
];

export const MOCK_SINGLE_RESPONDERS: SingleResponder[] = [
    {
        component: "card-checkout",
        ...MOCK_PEOPLE.tunde,
        incidentKeys: [MOCK_INCIDENT_KEY, "PAY-131", "PAY-097"],
    },
];
