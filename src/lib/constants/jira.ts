export const JIRA_PAGE_SIZE = 100;

export const JIRA_SEARCH_FIELDS =
    "summary,description,created,resolutiondate,reporter,components,labels,status";

export const INCIDENT_LABEL = "black-box-incident";

export const INCIDENT_LIST_LIMIT = 20;

export const LINKED_TICKET_LIMIT = 100;

export const CONFLUENCE_PAGE_ID = /\/pages\/(\d+)/;

export const CONFLUENCE_EDITOR_NAME = "Confluence editor";

export const PAGE_VERSION_ID_PREFIX = "pv-";

export const APP_EVENT_ID_PREFIX = "app-";

export const APP_LINK_FIELD = "RemoteWorkItemLink";

export const SUMMARY_MAX_LENGTH = 140;

export const ANTIBODY_KEY_PREFIX = "antibody#";

export const TRACKED_FIELDS: Readonly<
    Record<string, "status" | "assignee" | "priority" | "link">
> = {
    status: "status",
    assignee: "assignee",
    priority: "priority",
    Link: "link",
};

export const RESOLUTION_FIELD = "resolution";

export const JIRA_STEPS = {
    getIssue: "GET /rest/api/3/issue/{key}",
    getChangelog: "GET /rest/api/3/issue/{key}/changelog",
    getComments: "GET /rest/api/3/issue/{key}/comment",
    searchIssues: "POST /rest/api/3/search/jql",
    getRemoteLinks: "GET /rest/api/3/issue/{key}/remotelink",
    getUsers: "GET /rest/api/3/user/bulk",
} as const;

export const AVATAR_SIZE = "32x32";
