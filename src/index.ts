import Resolver from "@forge/resolver";
import { RESOLVER_ACTIONS } from "./lib/constants.ts";
import { getHealth } from "./resolvers/health.ts";

const resolver = new Resolver();

resolver.define(RESOLVER_ACTIONS.health, () => getHealth());

export const handler = resolver.getDefinitions();
