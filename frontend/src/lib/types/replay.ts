import type { SEVERITY_LEVELS, TIME_MODES } from "@/lib/constants";
export type {
    Actor,
    Exposure,
    IncidentStatus,
    IncidentStatusCategory,
    IncidentSummary,
    Money,
    Replay,
    ReplayFrame,
    Responder,
    SingleResponder,
    TimelineEvent,
    TimelineEventKind,
    TimelineLane,
} from "@shared/replay";

export type TimeMode = (typeof TIME_MODES)[number];

export type Severity = (typeof SEVERITY_LEVELS)[number];
