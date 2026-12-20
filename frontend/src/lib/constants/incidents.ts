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
    resolved: "Resolved",
    noComponent: "No component",
    noMoneyLost: "None recorded",
    moneyLostLine: (amount: string) => `${amount} lost`,
    severity: { high: "High", medium: "Medium", low: "Low" },
    duration: (hours: number, minutes: number) =>
        hours === 0 ? `${minutes} min` : `${hours} h ${minutes} min`,
    hasAntibody: "Remembered",
    noAntibody: "Not yet",
    emptyTitle: "No incidents yet.",
    emptyHint: "Seed the workspace or stage one from Setup.",
    loading: "Loading incidents…",
    error: "Black Box couldn't load your incidents. Try again in a moment.",
} as const;

export const DRILL_COPY = {
    intro: "Re-run a past incident against the team and score the response against the original.",
    pickHint:
        "Pick a resolved incident to re-run. Its tickets arrive again on the original timing, and your response is scored against the real one.",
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
    progress: (arrived: number, total: number) =>
        `${arrived} of ${total} ${total === 1 ? "ticket" : "tickets"} arrived`,
    noData: "—",
    deltaSame: "No change",
    deltaMinutes: (minutes: number) =>
        `${minutes > 0 ? "+" : "−"}${Math.abs(Math.round(minutes))} min`,
    empty: "Stage an incident first, then drill it here.",
    starting: "Starting drill…",
    startError:
        "The drill couldn't start. Check you can create issues in this project, then try again.",
    loading: "Loading drill…",
    error: "Black Box couldn't load this drill's status. It keeps checking.",
} as const;

export const DRILL_NOT_FOUND_CODE = "UPSTREAM_404";
