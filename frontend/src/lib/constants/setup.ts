export const SETUP_STEPS = ["seed", "stage", "antibody", "postmortem"] as const;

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
    staging: "Staging…",
    stageSteps: (steps: number) => `${steps} steps scheduled.`,
    stageFinishes: (time: string) => `Finishes around ${time}.`,
    stageDrillHint:
        "The incident plays out over about 20 to 40 minutes. Target this incident when you start a drill.",
    antibody: "Save antibody",
    antibodyHint:
        "Remember this incident so the next one like it is recognised.",
    issueKey: "Incident key",
    rootCause: "Root-cause step",
    firstChecks: "First checks, one per line",
    antibodyConfirm: (issueKey: string) =>
        `Save an antibody for ${issueKey}? Future issues will be matched against it.`,
    rootCauseOptional: "Optional. The step that actually fixed it.",
    firstChecksHint: "One check per line, in the order to run them.",
    antibodyDone: (incidentKey: string) => `Antibody saved for ${incidentKey}.`,
    signals: "Signals",
    keywords: "Keywords",
    moneyLost: "Money lost",
    none: "None",
    postmortem: "Save postmortem",
    postmortemHint: "Writes the replay-drafted postmortem to Confluence.",
    postmortemConfirm: (issueKey: string, spaceKey: string) =>
        `Write the ${issueKey} postmortem to the ${spaceKey} space? An existing postmortem gets a new version.`,
    postmortemDone: "Postmortem saved.",
    openPage: "Open page",
    seeding: "Seeding…",
    saving: "Saving…",
    seedPages: (pages: number) => `${pages} runbook pages created.`,
    seedPageErrors: (count: number) =>
        `${count} runbook pages or links failed:`,
    pageId: "Page ID",
    errorCode: "Error code",
} as const;

export const SETUP_CHECKLIST_COPY = {
    title: "Get the demo site ready",
    description:
        "Four steps, in order, to fill this site with incidents worth exploring.",
    status: { todo: "Not started", done: "Done" },
    runAgain: "Run again",
    stepLabel: (step: number, total: number) => `Step ${step} of ${total}`,
    site: "Site",
    siteProject: "Jira project",
    siteSpace: "Confluence space",
    siteUnknown: "Not set yet",
    judges: "What judges see",
    judgesPoints: [
        "The issue panel recognises a repeat incident and names who fixed it last time.",
        "The replay runs the incident across Jira, Confluence and people, with the money as it happened.",
        "The drill re-runs a real incident and scores your response against the original; the postmortem lands in Confluence.",
    ],
} as const;
