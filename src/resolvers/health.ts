import { ok, type ResolverResult } from "../lib/result.ts";

export type HealthPayload = {
    status: "ok";
    runtime: "forge";
};

export const getHealth = (): ResolverResult<HealthPayload> =>
    ok({ status: "ok", runtime: "forge" });
