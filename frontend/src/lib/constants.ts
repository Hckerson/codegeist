export const QUERY_STALE_TIME = 60 * 1000;

export const BRIDGE_REQUEST_FAILED =
    "The Forge resolver request could not be completed";

export const MODULE_KEYS = {
    issuePanel: "black-box-panel",
    globalPage: "black-box-page",
} as const;

export const FORGE_CONTEXT_QUERY_KEY = "forgeContext";

export const DRILL_POLL_INTERVAL = 5 * 1000;

export const NAVIGATION_TARGET_MODULE = "module";

export const PAGE_PATH_SEPARATOR = "/";

export const MINOR_UNITS_PER_MAJOR = 100;

export const TIME_MODES = ["real", "event"] as const;

export const DEFAULT_TIME_MODE = "real";

export const MINUTES_PER_HOUR = 60;

export const APP_NAME = "Black Box";

export const COMMON_COPY = {
    loading: "Loading…",
    retry: "Try again",
    cancel: "Cancel",
    confirm: "Confirm",
    error: "Black Box couldn't load this. Check your connection and try again.",
    minutes: (value: number) => `${Math.round(value)} min`,
} as const;

export const PANEL_COPY = {
    heading: "Seen this before?",
    matchTitle: (incidentKey: string) => `This looks like ${incidentKey} again`,
    score: "Match",
    moneyLost: "Lost last time",
    timeToFix: "Time to fix",
    rootCause: "Root cause",
    firstChecks: "Check these first",
    matchedSignals: "Matched on",
    sameComponent: "Same component",
    singleResponder: (name: string) => `Only ${name} has fixed this before`,
    replay: "Replay this",
    noMatch: "No past incident looks like this one yet.",
    noIssue: "Open an issue to check it against past incidents.",
} as const;

export const TAB_COPY = {
    replay: "Replay theatre",
    incidents: "Incidents",
    drill: "Drill",
    setup: "Setup",
} as const;

export const REPLAY_COPY = {
    pick: "Pick an incident to replay.",
    play: "Play",
    pause: "Pause",
    stepBack: "Previous event",
    stepForward: "Next event",
    scrubber: "Incident timeline",
    timeMode: "Time",
    timeModes: { real: "Real time", event: "Event time" },
    lanes: {
        jira: "Jira",
        confluence: "Confluence",
        people: "People",
        money: "Money",
    },
    moneyMeter: "Money at risk",
    perHour: "per hour",
    responders: "Who acted",
    actions: (count: number) => `${count} actions`,
    narration: "What happened",
    emptyLane: "Nothing here",
    noFrames: "This incident has no recorded history yet.",
} as const;

export const INCIDENTS_COPY = {
    columns: {
        incident: "Incident",
        component: "Component",
        started: "Started",
        duration: "Duration",
        moneyLost: "Money lost",
        antibody: "Antibody",
    },
    live: "Live",
    hasAntibody: "Remembered",
    noAntibody: "Not yet",
    empty: "No incidents yet. Seed the workspace or stage one from Setup.",
} as const;

export const DRILL_COPY = {
    intro: "Re-run a past incident against the team and score the response against the original.",
    stagedOnly: "Drills work on staged incidents only; seeded ones resolve within seconds.",
    incident: "Incident to drill",
    start: "Start drill",
    running: "Drill running. Tickets arrive on their original pacing.",
    original: "Original",
    drill: "Drill",
    firstAction: "Time to first action",
    fix: "Time to fix",
    moneyLost: "Money lost",
    moneySaved: "Money saved",
    verdicts: { faster: "Faster", slower: "Slower", same: "Same pace" },
    empty: "Stage an incident first, then drill it here.",
} as const;

export const SETUP_COPY = {
    projectKey: "Jira project key",
    projectKeyHint: "Uppercase, e.g. PAY",
    spaceKey: "Confluence space key",
    spaceKeyOptional: "Optional. Adds a runbook page per seeded incident.",
    seed: "Seed workspace",
    seedHint: "Creates past incidents, runbook pages and antibodies instantly.",
    seedDone: (incidents: number, antibodies: number) =>
        `Seeded ${incidents} incidents and ${antibodies} antibodies.`,
    stage: "Stage incident",
    stageHint: "Plays a live incident onto this site over 20 to 40 minutes.",
    stageDone: (incidentKey: string) => `Staging ${incidentKey}.`,
    antibody: "Save antibody",
    antibodyHint: "Remember this incident so the next one like it is recognised.",
    issueKey: "Incident key",
    rootCause: "Root-cause step",
    firstChecks: "First checks, one per line",
    antibodyConfirm: (issueKey: string) =>
        `Save an antibody for ${issueKey}? Future issues will be matched against it.`,
    postmortem: "Save postmortem",
    postmortemHint: "Writes the replay-drafted postmortem to Confluence.",
    postmortemConfirm: (issueKey: string, spaceKey: string) =>
        `Write the ${issueKey} postmortem to the ${spaceKey} space? An existing postmortem gets a new version.`,
    postmortemDone: "Postmortem saved.",
    openPage: "Open page",
    seeding: "Seeding…",
    saving: "Saving…",
    seedPages: (pages: number) => `${pages} runbook pages created.`,
    pageId: "Page ID",
    errorCode: "Error code",
} as const;

export const PAGE_TABS = ["replay", "incidents", "drill", "setup"] as const;

export const DEFAULT_PAGE_TAB = "replay";

export const PLAYBACK_TICK_MS = 250;

export const PLAYBACK_MINUTES_PER_TICK = 1;

export const FIRST_CHECKS_SEPARATOR = /\r?\n/;

export const MS_PER_MINUTE = 60 * 1000;

export const MONEY_LOCALE = "en-NG";

export const PERCENT = 100;
