import { useQuery } from "@tanstack/react-query";
import { ACTION_KEYS } from "@shared/actions";
import { forgeClient } from "@/lib/forge-client";

export const useIncidents = () =>
    useQuery({
        queryKey: [ACTION_KEYS.listIncidents],
        queryFn: () => forgeClient.invoke(ACTION_KEYS.listIncidents, {}),
    });
