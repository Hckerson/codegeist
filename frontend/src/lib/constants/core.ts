export const QUERY_STALE_TIME = 60 * 1000;

export const BRIDGE_REQUEST_FAILED =
    "The Forge resolver request could not be completed";

export const MODULE_KEYS = {
    issuePanel: "black-box-panel",
    globalPage: "black-box-page",
} as const;

export const FORGE_CONTEXT_QUERY_KEY = "forgeContext";

export const DRILL_POLL_INTERVAL = 5 * 1000;

export const REPLAY_LIVE_POLL_INTERVAL = 30 * 1000;

export const DRILL_MAX_RETRIES = 3;

export const NAVIGATION_TARGET_MODULE = "module";
export const JIRA_BROWSE_PATH = "/browse/";

export const PAGE_PATH_SEPARATOR = "/";

export const MINOR_UNITS_PER_MAJOR = 100;

export const TIME_MODES = ["real", "event"] as const;

export const DEFAULT_TIME_MODE = "real";

export const MINUTES_PER_HOUR = 60;

export const PAGE_TABS = ["replay", "incidents", "drill", "setup"] as const;

export const DEFAULT_PAGE_TAB = "replay";

export const PLAYBACK_TICK_MS = 250;

export const PLAYBACK_MINUTES_PER_TICK = 1;

export const FIRST_CHECKS_SEPARATOR = /\r?\n/;

export const MS_PER_MINUTE = 60 * 1000;

export const MONEY_LOCALE = "en-NG";

export const PERCENT = 100;

export const SEVERITY_LEVELS = ["high", "medium", "low"] as const;

export const SEVERITY_MIN_MAJOR_PER_HOUR = {
    high: 100_000,
    medium: 25_000,
} as const;

export const GAP_MARKER_MINUTES = 30;

export const ALERT_EVENT_KINDS = ["created", "status", "money"] as const;

export const PREVIEW_BRIDGE_ERROR =
    "Local preview: Forge calls are not available outside Jira";

export const DURATION_SECONDS = {
    fast: 0.12,
    normal: 0.2,
    slow: 0.3,
    slower: 0.6,
} as const;

export const COUNT_ROLL_MS = 420;

export const TABS_FADE_PX = 28;

export const TABS_HEIGHT_SETTLE_MS = 320;

export const RADIO_CARD_RADIUS_PX = 12;

export const IDLE_PREFETCH_TIMEOUT = 2 * 1000;
