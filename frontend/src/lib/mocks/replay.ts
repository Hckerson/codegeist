import type {
    Actor,
    Replay,
    ReplayFrame,
    TimelineEventKind,
    TimelineLane,
} from "@/lib/types/replay";
import { MS_PER_MINUTE } from "@/lib/constants";
import {
    MOCK_CURRENCY,
    MOCK_INCIDENT_KEY,
    MOCK_PEOPLE,
    MOCK_SITE_URL,
} from "@/lib/mocks/people";

const STARTED_AT = "2026-12-11T09:02:00+01:00";
const MAX_EVENT_GAP_MINUTES = 4;

type Step = [
    minute: number,
    lane: TimelineLane,
    kind: TimelineEventKind,
    actor: Actor | null,
    summary: string,
    amountMinor?: number,
];

const { amaka, tunde, zainab } = MOCK_PEOPLE;

const STEPS: Step[] = [
    [0, "jira", "created", zainab, "Customer charged twice on card checkout"],
    [
        0,
        "money",
        "money",
        null,
        "Customer ticket: charged twice for ₦18,500",
        1_850_000,
    ],
    [4, "jira", "priority", zainab, "Priority raised to Highest"],
    [7, "people", "joined", amaka, "Amaka Obi joined from Payments On-call"],
    [11, "jira", "comment", amaka, "14 duplicate charges in the last hour"],
    [
        12,
        "money",
        "money",
        null,
        "13 more duplicate charges reported",
        39_450_000,
    ],
    [18, "confluence", "page-version", amaka, "Opened runbook: Card retries"],
    [26, "jira", "status", amaka, "Status changed to Investigating"],
    [34, "people", "joined", tunde, "Tunde Bakare joined from Card Platform"],
    [41, "jira", "comment", tunde, "Webhook retry fired before ack was stored"],
    [
        47,
        "money",
        "money",
        null,
        "49 more duplicate charges reported",
        127_600_000,
    ],
    [58, "jira", "link", tunde, "Linked PAY-131: webhook idempotency key"],
    [72, "jira", "comment", tunde, "Retries paused on the card gateway"],
    [
        79,
        "money",
        "money",
        null,
        "Final batch of duplicate charges",
        45_700_000,
    ],
    [
        96,
        "confluence",
        "page-version",
        tunde,
        "Runbook updated: check ack store",
    ],
    [108, "jira", "comment", zainab, "Refunds queued for 81 customers"],
    [122, "jira", "resolved", amaka, "Resolved: idempotency key restored"],
];

const offsetAt = (minute: number) =>
    new Date(Date.parse(STARTED_AT) + minute * MS_PER_MINUTE).toISOString();

const toFrames = (steps: Step[]): ReplayFrame[] => {
    let eventOffset = 0;
    let previous = 0;
    return steps.map(([minute, lane, kind, actor, summary, amount], index) => {
        eventOffset += Math.min(minute - previous, MAX_EVENT_GAP_MINUTES);
        previous = minute;
        return {
            realOffsetMinutes: minute,
            eventOffsetMinutes: eventOffset,
            event: {
                id: `${MOCK_INCIDENT_KEY}-${index}`,
                at: offsetAt(minute),
                lane,
                kind,
                actor,
                summary,
                issueKey: MOCK_INCIDENT_KEY,
                url: `${MOCK_SITE_URL}/browse/${MOCK_INCIDENT_KEY}`,
                money:
                    amount === undefined
                        ? null
                        : { amountMinor: amount, currency: MOCK_CURRENCY },
            },
        };
    });
};

const frames = toFrames(STEPS);

export const MOCK_REPLAY: Replay = {
    incidentKey: MOCK_INCIDENT_KEY,
    title: "Customer charged twice on card checkout",
    startedAt: STARTED_AT,
    resolvedAt: offsetAt(122),
    status: { name: "Done", category: "done" },
    frames,
    exposure: [
        {
            currency: MOCK_CURRENCY,
            totalMinor: 214_600_000,
            perHourMinor: 105_540_000,
        },
    ],
    avatars: {},
    responders: [
        {
            ...amaka,
            actionCount: 6,
            firstActionAt: offsetAt(7),
        },
        {
            ...tunde,
            actionCount: 5,
            firstActionAt: offsetAt(34),
        },
        {
            ...zainab,
            actionCount: 3,
            firstActionAt: offsetAt(0),
        },
    ],
};

export const MOCK_NARRATIVE = {
    incidentKey: MOCK_INCIDENT_KEY,
    narrative: [
        "Zainab logged duplicate card charges at 09:02; 14 customers were hit inside the first hour.",
        "Amaka took the incident at 09:09 and opened the card-retries runbook.",
        "Tunde found the webhook retry firing before the ack was stored and paused gateway retries at 10:14.",
        "Exposure stopped at ₦2,146,000; refunds were queued for 81 customers and the incident resolved at 11:04.",
    ],
};
