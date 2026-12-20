import { skipToken, useQuery } from "@tanstack/react-query";
import { ACTION_KEYS } from "@shared/actions";
import { forgeClient } from "@/lib/forge-client";
import { replayRefetchInterval } from "@/lib/replay/live";

export const useReplay = (issueKey: string | null) =>
    useQuery({
        queryKey: [ACTION_KEYS.getReplay, issueKey],
        queryFn: issueKey
            ? () => forgeClient.invoke(ACTION_KEYS.getReplay, { issueKey })
            : skipToken,
        refetchInterval: (query) =>
            replayRefetchInterval(query.state.data, query.state.error),
    });
