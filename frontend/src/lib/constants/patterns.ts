export const PATTERNS_COPY = {
    noActivity: "No activity yet",
    showOlder: "Show older activity",
    loadingOlder: "Loading older activity",
    loadingActivity: "Loading activity",
    details: "Details",
    justNow: "Just now",
    notSet: "Not set",
    emptyValue: "—",
    showDetails: "Show details",
    hideDetails: "Hide details",
    newMessages: "New messages",
    newMessage: "new message",
    newMessagesCounted: "new messages",
    calloutTone: {
        note: "Note",
        info: "Info",
        tip: "Tip",
        success: "Success",
        warning: "Warning",
        danger: "Important",
    },
    value: "Value",
    valueLower: "value",
    edit: (label: string) => `Edit ${label.toLowerCase()}`,
    copy: (label: string) => `Copy ${label.toLowerCase()}`,
    copied: "Copied",
    copyFailed: "Couldn’t copy",
    copiedStatus: (label: string) => `${label} copied`,
    copyFailedStatus: "Couldn’t copy. Select the text and copy it instead.",
    saveFailed: "Couldn’t save. Try again.",
    editHint: "Enter to save, Escape to cancel.",
} as const;

export const TIMELINE_LOCALE = "en-US";

export const TIMELINE_CLOCK = {
    stepMs: 30_000,
    pollMs: 5_000,
    justNowSeconds: 45,
    relativeHours: 4,
    weekDays: 7,
} as const;

export const KEY_VALUE_DEFAULTS = {
    labelWidth: 128,
    copyTimeoutMs: 1600,
    middleTruncateMin: 14,
    middleTail: 6,
} as const;

export const UNREAD_DIVIDER_DEFAULTS = {
    seenDelayMs: 3000,
    seenRatio: 0.98,
    scrollAnchor: 0.25,
} as const;
