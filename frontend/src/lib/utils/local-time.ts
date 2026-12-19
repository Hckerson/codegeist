const timeFormatter = new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
});

export const formatLocalTime = (iso: string) =>
    timeFormatter.format(new Date(iso));

type ZoneOptions = {
    locale?: string | undefined;
    timeZone?: string | undefined;
};

export const formatClock = (
    iso: string,
    { locale, timeZone }: ZoneOptions = {},
) =>
    new Intl.DateTimeFormat(locale, {
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
        timeZone,
    }).format(new Date(iso));

export const formatDay = (
    iso: string,
    { locale, timeZone }: ZoneOptions = {},
) =>
    new Intl.DateTimeFormat(locale, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone,
    }).format(new Date(iso));

export const zoneLabel = (
    iso: string,
    { locale, timeZone }: ZoneOptions = {},
) =>
    new Intl.DateTimeFormat(locale, { timeZoneName: "shortOffset", timeZone })
        .formatToParts(new Date(iso))
        .find((part) => part.type === "timeZoneName")?.value ?? "";
