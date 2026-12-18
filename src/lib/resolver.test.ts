import { describe, expect, it } from "vitest";
import { INVALID_PAYLOAD, RESOLVER_FAILED } from "./constants";
import { defineResolver } from "./resolver";
import { SourceError } from "./sources/jira";
import { fail, ok } from "./result";

const health = { status: "ok", runtime: "forge" } as const;

describe("defineResolver", () => {
    it("validates the payload and wraps the handler's result", async () => {
        const run = defineResolver("health", () => health);

        await expect(run({ payload: {}, context: {} })).resolves.toEqual(
            ok(health),
        );
    });

    it("treats a missing payload as empty", async () => {
        const run = defineResolver("health", () => health);

        await expect(run({})).resolves.toEqual(ok(health));
    });

    it("rejects a payload that fails the action's input schema", async () => {
        const run = defineResolver("health", () => health);

        await expect(run({ payload: "not an object" })).resolves.toEqual(
            fail("INVALID_PAYLOAD", INVALID_PAYLOAD),
        );
    });

    it("turns a thrown handler error into the typed failure envelope", async () => {
        const run = defineResolver("health", () => {
            throw new Error("boom");
        });

        await expect(run({ payload: {} })).resolves.toEqual(
            fail("INTERNAL", RESOLVER_FAILED),
        );
    });

    it("passes the Forge context to the handler", async () => {
        const seen: unknown[] = [];
        const run = defineResolver("health", (_payload, context) => {
            seen.push(context["accountId"]);
            return health;
        });

        await run({ payload: {}, context: { accountId: "abc" } });
        expect(seen).toEqual(["abc"]);
    });

    it("reports an upstream HTTP failure with its status", async () => {
        const resolve = defineResolver("health", () => {
            throw new SourceError(401, "Unauthorized");
        });
        expect(await resolve({})).toEqual(fail("UPSTREAM_401", "Unauthorized"));
    });
});
