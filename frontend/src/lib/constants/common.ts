export const APP_NAME = "Black Box";

export const COMMON_COPY = {
    loading: "Loading…",
    retry: "Try again",
    cancel: "Cancel",
    confirm: "Confirm",
    error: "Black Box couldn't load this. Check your connection and try again.",
    minutes: (value: number) => `${Math.round(value)} min`,
} as const;

export const TAB_COPY = {
    label: "Black Box",
    replay: "Replay theatre",
    incidents: "Incidents",
    drill: "Drill",
    setup: "Setup",
} as const;
