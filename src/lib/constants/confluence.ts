export const SPACE_NOT_FOUND = "No Confluence space has this key";

export const TEAMWORK_GRAPH_PAGE_SIZE = 25;

export const TEAMWORK_GRAPH_FANOUT_LIMIT = 10;

export const TEAMWORK_GRAPH_OPERATIONS = {
    linkedWork: "blackbox_incidentLinkedWork",
    pageContributors: "blackbox_runbookContributors",
    userTeams: "blackbox_responderTeams",
} as const;

export const PEOPLE_LANE_COPY = {
    linkedWork: "Linked work:",
    linkedResolved: "Linked work resolved:",
    joinedFrom: "joined from",
} as const;

export const POSTMORTEM_HIGHLIGHT_LIMIT = 15;

export const POSTMORTEM_HIGHLIGHT_KINDS: ReadonlySet<string> = new Set([
    "created",
    "status",
    "assignee",
    "priority",
    "resolved",
    "page-version",
    "money",
]);

export const POSTMORTEM_LINK = {
    relationship: "Postmortem",
    globalIdPrefix: "black-box-postmortem:",
} as const;

export const POSTMORTEM_COPY = {
    titlePrefix: "Postmortem",
    summary: "Summary",
    timeline: "Timeline highlights",
    money: "Money exposed",
    responders: "Responders",
    rootCause: "Root cause",
    firstChecks: "First checks next time",
    noneRecorded: "None recorded yet.",
    exposedTotal: "exposed",
    perHour: "per hour",
    actions: "actions",
    firstAction: "first action at",
} as const;

export const POSTMORTEM_VERSION_MESSAGE = "Updated from the Black Box replay";

export const SOURCE_STEPS = {
    getPage: "GET /wiki/api/v2/pages/{id}",
    getPageVersions: "GET /wiki/api/v2/pages/{id}/versions",
    getSpace: "GET /wiki/api/v2/spaces",
    findPage: "GET /wiki/api/v2/pages?title",
    createPage: "POST /wiki/api/v2/pages",
    updatePage: "PUT /wiki/api/v2/pages/{id}",
    addRemoteLink: "POST /rest/api/3/issue/{key}/remotelink",
} as const;
