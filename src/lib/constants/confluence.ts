export const SPACE_NOT_FOUND = "No Confluence space has this key";

export const PAGE_LINK_MISSING =
    "Confluence returned no absolute link for the page";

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
    getSiteBase: "GET /wiki/api/v2/spaces?limit=1",
    findPage: "GET /wiki/api/v2/pages?title",
    createPage: "POST /wiki/api/v2/pages",
    updatePage: "PUT /wiki/api/v2/pages/{id}",
    addRemoteLink: "POST /rest/api/3/issue/{key}/remotelink",
    getProperty: "GET /wiki/api/v2/pages/{id}/properties",
    createProperty: "POST /wiki/api/v2/pages/{id}/properties",
    updateProperty: "PUT /wiki/api/v2/pages/{id}/properties/{propertyId}",
} as const;

export const RUNBOOK_VERSION_MESSAGE = "Updated by Black Box seed";

export const RUNBOOK_MARKER_KEY = "black-box-seed";

export const RUNBOOK_EDITED_BY_PERSON =
    "edited by a person, so seed left it unchanged";

export const RUNBOOK_LINK = { relationship: "Runbook" } as const;

export const POSTMORTEM_TITLE_TAKEN =
    "another page in this space already has this title; rename or move it, then save again";
