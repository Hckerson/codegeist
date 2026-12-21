import Resolver from "@forge/resolver";
import { ACTION_KEYS } from "../shared/actions";
import { defineAction } from "./lib/action";
import { defineResolver } from "./lib/resolver";
import {
    saveIncidentAntibody,
    saveIncidentPostmortem,
} from "./resolvers/antibody";
import { getHealth } from "./resolvers/health";
import {
    explainIncident as explain,
    getFingerprintMatches,
    getIncidents,
    getReplay,
    getSingleResponders,
} from "./resolvers/incidents";
import {
    getDrill,
    listDrills,
    seedWorkspace,
    stageIncident,
    startDrill,
} from "./resolvers/staging";

const resolver = new Resolver();

resolver.define(
    ACTION_KEYS.health,
    defineResolver(ACTION_KEYS.health, getHealth),
);
resolver.define(
    ACTION_KEYS.getReplay,
    defineResolver(ACTION_KEYS.getReplay, getReplay),
);
resolver.define(
    ACTION_KEYS.listIncidents,
    defineResolver(ACTION_KEYS.listIncidents, getIncidents),
);
resolver.define(
    ACTION_KEYS.matchFingerprint,
    defineResolver(ACTION_KEYS.matchFingerprint, getFingerprintMatches),
);
resolver.define(
    ACTION_KEYS.explainIncident,
    defineResolver(ACTION_KEYS.explainIncident, explain),
);
resolver.define(
    ACTION_KEYS.listSingleResponders,
    defineResolver(ACTION_KEYS.listSingleResponders, getSingleResponders),
);

resolver.define(
    ACTION_KEYS.seedWorkspace,
    defineResolver(ACTION_KEYS.seedWorkspace, seedWorkspace),
);
resolver.define(
    ACTION_KEYS.stageIncident,
    defineResolver(ACTION_KEYS.stageIncident, stageIncident),
);
resolver.define(
    ACTION_KEYS.startDrill,
    defineResolver(ACTION_KEYS.startDrill, startDrill),
);
resolver.define(
    ACTION_KEYS.getDrill,
    defineResolver(ACTION_KEYS.getDrill, getDrill),
);
resolver.define(
    ACTION_KEYS.listDrills,
    defineResolver(ACTION_KEYS.listDrills, listDrills),
);

resolver.define(
    ACTION_KEYS.saveAntibody,
    defineResolver(ACTION_KEYS.saveAntibody, saveIncidentAntibody),
);
resolver.define(
    ACTION_KEYS.savePostmortem,
    defineResolver(ACTION_KEYS.savePostmortem, saveIncidentPostmortem),
);

export const handler = resolver.getDefinitions();

export { stagingConsumer } from "./lib/staging/consumer";

export const replayIncident = defineAction(ACTION_KEYS.getReplay, getReplay);
export const matchFingerprint = defineAction(
    ACTION_KEYS.matchFingerprint,
    getFingerprintMatches,
);
export const explainIncident = defineAction(
    ACTION_KEYS.explainIncident,
    explain,
);
export const singleResponders = defineAction(
    ACTION_KEYS.listSingleResponders,
    getSingleResponders,
);
