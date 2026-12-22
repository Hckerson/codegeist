import { lazy } from "react";

const loadReplay = () => import("@/components/replay/replay-view");
const loadIncidents = () => import("@/components/incidents/incidents-view");
const loadDrill = () => import("@/components/drill/drill-view");
const loadSetup = () => import("@/components/global-page/setup-view");

export const ReplayView = lazy(async () => ({
    default: (await loadReplay()).ReplayView,
}));

export const IncidentsView = lazy(async () => ({
    default: (await loadIncidents()).IncidentsView,
}));

export const DrillView = lazy(async () => ({
    default: (await loadDrill()).DrillView,
}));

export const SetupView = lazy(async () => ({
    default: (await loadSetup()).SetupView,
}));

export const prefetchViews = () => {
    for (const load of [loadReplay, loadIncidents, loadDrill, loadSetup]) {
        load().catch(() => undefined);
    }
};
