import type { ActionOutput } from "@shared/actions";
import {
    DRILL_MAX_RETRIES,
    DRILL_NOT_FOUND_CODE,
    DRILL_POLL_INTERVAL,
} from "@/lib/constants";
import { errorDetails } from "@/lib/utils/error-details";

export const drillRefetchInterval = (
    drill: ActionOutput<"getDrill"> | undefined,
    error: unknown = null,
): number | false =>
    error || drill?.status === "done" ? false : DRILL_POLL_INTERVAL;

export const drillRetry = (failureCount: number, error: unknown) =>
    errorDetails(error).code !== DRILL_NOT_FOUND_CODE &&
    failureCount < DRILL_MAX_RETRIES;
