import { useCallback } from "react";
import { MODULE_KEYS } from "@/lib/constants";
import { useOpenModule } from "@/lib/hooks/use-forge-context";
import { pagePath } from "@/lib/routing/page-path";

export const useOpenReplay = () => {
    const open = useOpenModule();
    const { mutate } = open;
    const openReplay = useCallback(
        (incidentKey: string) =>
            mutate({
                moduleKey: MODULE_KEYS.globalPage,
                path: pagePath({ tab: "replay", issueKey: incidentKey }),
            }),
        [mutate],
    );
    return { openReplay, isOpening: open.isPending, error: open.error };
};
