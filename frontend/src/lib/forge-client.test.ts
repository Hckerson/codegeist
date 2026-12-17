import { beforeEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";

const invokeMock = vi.fn();

vi.mock("@forge/bridge", () => ({
    invoke: (...args: unknown[]) => invokeMock(...args),
}));

import { ForgeBridgeError, forgeClient } from "@/lib/forge-client";

const sampleSchema = z.object({ status: z.literal("ok") });

describe("forgeClient", () => {
    beforeEach(() => {
        invokeMock.mockReset();
    });

    it("parses and unwraps a valid ok envelope", async () => {
        invokeMock.mockResolvedValue({ ok: true, data: { status: "ok" } });

        await expect(
            forgeClient.invoke("health", sampleSchema),
        ).resolves.toEqual({ status: "ok" });
    });

    it("throws a typed ForgeBridgeError when the resolver fails", async () => {
        invokeMock.mockResolvedValue({
            ok: false,
            code: "FORBIDDEN",
            message: "Missing scope",
        });

        await expect(
            forgeClient.invoke("health", sampleSchema),
        ).rejects.toMatchObject({
            code: "FORBIDDEN",
            message: "Missing scope",
        });
    });

    it("rejects malformed resolver payloads at the boundary", async () => {
        invokeMock.mockResolvedValue({ ok: true, data: { status: "bad" } });

        await expect(
            forgeClient.invoke("health", sampleSchema),
        ).rejects.toBeInstanceOf(ForgeBridgeError);
    });
});
