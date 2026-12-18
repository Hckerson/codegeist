import type { TIME_MODES } from "@/lib/constants";
export type {
    Actor,
    Exposure,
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
