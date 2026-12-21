export const STAGING_QUEUE_KEY = "staging-queue";

export const STAGING_MAX_DELAY_SECONDS = 900;

export const STAGING_EARLY_TOLERANCE_SECONDS = 20;

export const STAGING_RETRY_AFTER_SECONDS = 60;

export const STAGING_MAX_RETRIES = 3;

export const STAGING_RUN_PREFIX = "staging-run#";

export const STAGING_STEP_PREFIX = "staging-step#";

export const STAGING_STEP_LABEL_PREFIX = "bb-step-";

export const STAGING_MAX_ACTORS = 3;

export const STAGING_USER_SEARCH_LIMIT = 50;

export const STAGING_MIN_TOTAL_SECONDS = 20 * 60;

export const STAGING_MAX_TOTAL_SECONDS = 40 * 60;

export const SEED_LABEL_PREFIX = "bb-seed-";

export const ISSUE_LINK_TYPE = "Relates";

export const PREFERRED_ISSUE_TYPES: readonly string[] = [
    "Bug",
    "Task",
    "Story",
];

export const STATUS_CATEGORIES = {
    inProgress: "indeterminate",
    done: "done",
} as const;

export const DRILL_LABEL = "black-box-drill";

export const DRILL_KEY_PREFIX = "drill#";

export const DRILL_LIST_JQL = `labels = "${DRILL_LABEL}" ORDER BY created DESC`;

export const DRILL_LIST_LIMIT = 10;

export const DRILL_SUMMARY_PREFIX = "Drill: ";

export const DRILL_FIRST_DELAY_SECONDS = 30;

export const DRILL_MIN_GAP_SECONDS = 60;

export const DRILL_MAX_TOTAL_SECONDS = 40 * 60;

export const MS_PER_SECOND = 1_000;

export const DRILL_NOT_FOUND = "No drill exists for this issue";

export const NO_STAGING_ACTOR = "Staging needs a signed-in Jira user";

export const HUMAN_ACCOUNT_TYPE = "atlassian";

export const RUNBOOK_TITLE_PREFIX = "Runbook: ";

export const RUNBOOK_LINK_PREFIX = "bb-runbook-";

export const SEED_SCRIPT_TOLERANCE_SECONDS = 300;
