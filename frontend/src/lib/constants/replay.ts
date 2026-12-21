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
    lanesTitle: "Side by side",
    lanesSubtitle: "Jira, Confluence, people and money on one clock.",
    lanesSlider: "Time in the incident",
    ofTotal: (total: string) => `Of ${total}`,
    notStarted: "Not started",
    live: "Live",
    loadError: "This replay couldn't load.",
    browseIncidents: "Browse incidents",
    openInJira: "Open in Jira",
    controls: "Replay controls",
    timeline: "Timeline",
    rankHeader: "#",
    nameHeader: "Name",
    actionsHeader: "Actions",
    noResponders: "No one has acted yet",
    loadingSuffix: ", loading",
    yourPosition: "Your position",
    you: "You",
    placesUp: " places up",
    placesDown: " places down",
    movedTo: (direction: "up" | "down", place: string) =>
        `You moved ${direction} to ${place}`,
    firstActed: (clock: string) => `First acted ${clock}`,
    timesShownIn: (zone: string) => `Times shown in ${zone}`,
    later: (span: string) => `${span} later…`,
    hours: (count: number) => (count === 1 ? "1 hour" : `${count} hours`),
    minutesSpan: (count: number) =>
        count === 1 ? "1 minute" : `${count} minutes`,
} as const;

export const LANE_GEOMETRY = {
    axis: 26,
    lane: 46,
    bar: 30,
    marker: 8,
    right: 10,
    labelWide: 88,
    labelNarrow: 64,
    narrowBelow: 520,
    fallbackWidth: 800,
    keyStepMinutes: 5,
} as const;

export const AXIS_TICK_STEPS_MINUTES = [5, 10, 15, 30, 60, 120, 240] as const;

export const AXIS_MAX_TICKS = 8;

export const LEADERBOARD_LIMIT = 8;

export const LEADERBOARD_MOVE_CLEAR_MS = 4000;

export const LEADERBOARD_LOADING_ROWS = 5;

export const ORDINAL_SUFFIXES: Record<string, string> = {
    one: "st",
    two: "nd",
    few: "rd",
    other: "th",
};

export const CHAPTER_JOINER = " · ";

export const LEADERBOARD_MOVE_WASH_S = 1.4;

export const LEADERBOARD_MOVE_WASH_DELAY_S = 0.2;

export const LEADERBOARD_ARROW_EXIT_S = 0.12;

export const LEADERBOARD_ARROW_REDUCED_S = 0.15;
