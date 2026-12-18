import { skipToken, useQuery } from "@tanstack/react-query";
import { ACTION_KEYS } from "@shared/actions";
import { forgeClient } from "@/lib/forge-client";

export const useExplainIncident = (issueKey: string | null) =>
    useQuery({
        queryKey: [ACTION_KEYS.explainIncident, issueKey],
        queryFn: issueKey
            ? () =>
                  forgeClient.invoke(ACTION_KEYS.explainIncident, { issueKey })
            : skipToken,
    });
