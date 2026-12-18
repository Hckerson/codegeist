import { FIRST_CHECKS_SEPARATOR } from "@/lib/constants";

export const parseFirstChecks = (text: string) =>
    text
        .split(FIRST_CHECKS_SEPARATOR)
        .map((line) => line.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, "").trim())
        .filter(Boolean);
