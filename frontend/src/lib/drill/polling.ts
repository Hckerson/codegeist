import type { ActionOutput } from "@shared/actions";
import { DRILL_POLL_INTERVAL } from "@/lib/constants";

export const drillRefetchInterval = (
    drill: ActionOutput<"getDrill"> | undefined,
): number | false =>
    drill?.status === "done" ? false : DRILL_POLL_INTERVAL;
