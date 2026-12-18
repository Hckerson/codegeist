import { useQuery } from "@tanstack/react-query";
import { ACTION_KEYS } from "@shared/actions";
import { forgeClient } from "@/lib/forge-client";

export const useSingleResponders = () =>
    useQuery({
        queryKey: [ACTION_KEYS.listSingleResponders],
        queryFn: () =>
            forgeClient.invoke(ACTION_KEYS.listSingleResponders, {}),
    });
