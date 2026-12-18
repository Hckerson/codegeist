import { skipToken, useQuery } from "@tanstack/react-query";
import { ACTION_KEYS } from "@shared/actions";
import { forgeClient } from "@/lib/forge-client";

export const useFingerprint = (issueKey: string | null) =>
    useQuery({
        queryKey: [ACTION_KEYS.matchFingerprint, issueKey],
        queryFn: issueKey
            ? () =>
                  forgeClient.invoke(ACTION_KEYS.matchFingerprint, { issueKey })
            : skipToken,
    });
