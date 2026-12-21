import type { QueryClient } from "@tanstack/react-query";
import { ACTION_KEYS } from "@shared/actions";
import { FORGE_CONTEXT_QUERY_KEY, MODULE_KEYS } from "@/lib/constants";
import { MOCK_DRILL, MOCK_DRILL_KEY, MOCK_DRILLS } from "@/lib/mocks/drill";
import { MOCK_INCIDENTS, MOCK_SINGLE_RESPONDERS } from "@/lib/mocks/incidents";
import { MOCK_INCIDENT_KEY } from "@/lib/mocks/people";
import {
    previewPanelIssueKey,
    seedPanelMatches,
} from "@/lib/mocks/preview-panel";
import { MOCK_NARRATIVE, MOCK_REPLAY } from "@/lib/mocks/replay";
import type { ForgeViewContext } from "@/lib/types/forge";

const PREVIEW_MODULE_PARAM = "module";

const PREVIEW_PATH_PARAM = "path";

const isPreview = () => import.meta.env.DEV && window.self === window.top;

const previewContext = (): ForgeViewContext => {
    const params = new URLSearchParams(location.search);
    const requested = params.get(PREVIEW_MODULE_PARAM);
    const moduleKey =
        requested === MODULE_KEYS.issuePanel
            ? MODULE_KEYS.issuePanel
            : MODULE_KEYS.globalPage;
    return {
        moduleKey,
        issueKey:
            moduleKey === MODULE_KEYS.issuePanel
                ? previewPanelIssueKey()
                : null,
        path: params.get(PREVIEW_PATH_PARAM) ?? "",
    };
};

export const seedPreviewCache = (queryClient: QueryClient) => {
    if (!isPreview()) return;
    queryClient.setDefaultOptions({
        queries: { staleTime: Number.POSITIVE_INFINITY, retry: false },
    });
    const entries: [readonly unknown[], unknown][] = [
        [[FORGE_CONTEXT_QUERY_KEY], previewContext()],
        [[ACTION_KEYS.getReplay, MOCK_INCIDENT_KEY], MOCK_REPLAY],
        [[ACTION_KEYS.explainIncident, MOCK_INCIDENT_KEY], MOCK_NARRATIVE],
        [[ACTION_KEYS.listIncidents], MOCK_INCIDENTS],
        [[ACTION_KEYS.listSingleResponders], MOCK_SINGLE_RESPONDERS],
        [[ACTION_KEYS.getDrill, MOCK_DRILL_KEY], MOCK_DRILL],
        [[ACTION_KEYS.listDrills], MOCK_DRILLS],
    ];
    for (const [queryKey, data] of entries) {
        queryClient.setQueryData(queryKey, data);
    }
    seedPanelMatches(queryClient);
};
