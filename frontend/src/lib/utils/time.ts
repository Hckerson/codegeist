import { MS_PER_MINUTE } from "@/lib/constants";

export const durationMinutes = (fromIso: string, toIso: string) =>
    Math.max(0, (Date.parse(toIso) - Date.parse(fromIso)) / MS_PER_MINUTE);
