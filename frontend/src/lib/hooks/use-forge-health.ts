import { useQuery } from "@tanstack/react-query";
import { ACTION_KEYS } from "@shared/actions";
import { forgeClient } from "@/lib/forge-client";

export const useForgeHealth = () =>
    useQuery({
        queryKey: [ACTION_KEYS.health],
        queryFn: () => forgeClient.invoke(ACTION_KEYS.health, {}),
    });
