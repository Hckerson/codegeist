import { beforeEach, describe, expect, it, vi } from "vitest";

const invokeMock = vi.fn();
const getContextMock = vi.fn();
const createHistoryMock = vi.fn();
const navigateMock = vi.fn();
const openMock = vi.fn();

vi.mock("@forge/bridge", () => ({
    invoke: (...args: unknown[]) => invokeMock(...args),
    view: {
        getContext: () => getContextMock(),
        createHistory: () => createHistoryMock(),
    },
    router: {
        navigate: (...args: unknown[]) => navigateMock(...args),
        open: (...args: unknown[]) => openMock(...args),
    },
}));

import { ForgeBridgeError, forgeClient } from "@/lib/forge-client";

describe("forgeClient", () => {
    beforeEach(() => {
        invokeMock.mockReset();
    });

    it("parses and unwraps a valid ok envelope", async () => {
        invokeMock.mockResolvedValue({
            ok: true,
            data: { status: "ok", runtime: "forge" },
        });

        await expect(forgeClient.invoke("health", {})).resolves.toEqual({
            status: "ok",
            runtime: "forge",
        });
    });

    it("throws a typed ForgeBridgeError when the resolver fails", async () => {
        invokeMock.mockResolvedValue({
            ok: false,
            code: "FORBIDDEN",
            message: "Missing scope",
        });

        await expect(forgeClient.invoke("health", {})).rejects.toMatchObject({
            code: "FORBIDDEN",
            message: "Missing scope",
        });
    });

    it("rejects malformed resolver payloads at the boundary", async () => {
        invokeMock.mockResolvedValue({ ok: true, data: { status: "bad" } });

        await expect(forgeClient.invoke("health", {})).rejects.toBeInstanceOf(
            ForgeBridgeError,
        );
    });

    it("reads the issue key and path from the view context", async () => {
        getContextMock.mockResolvedValue({
            moduleKey: "black-box-panel",
            extension: { issue: { key: "PAY-142" } },
        });
        createHistoryMock.mockResolvedValue({
            location: { pathname: "/replay/PAY-142" },
        });

        await expect(forgeClient.context()).resolves.toEqual({
            moduleKey: "black-box-panel",
            issueKey: "PAY-142",
            path: "/replay/PAY-142",
        });
    });

    it("falls back to no issue and an empty path", async () => {
        getContextMock.mockResolvedValue({ moduleKey: "black-box-page" });
        createHistoryMock.mockRejectedValue(new Error("no history"));

        await expect(forgeClient.context()).resolves.toEqual({
            moduleKey: "black-box-page",
            issueKey: null,
            path: "",
        });
    });

    it("rejects a context without a module key", async () => {
        getContextMock.mockResolvedValue({ extension: {} });

        await expect(forgeClient.context()).rejects.toMatchObject({
            code: "INVALID_CONTEXT",
        });
    });

    it("navigates to a module path", async () => {
        navigateMock.mockResolvedValue(undefined);

        await forgeClient.openModule("black-box-page", "/replay/PAY-142");

        expect(navigateMock).toHaveBeenCalledWith({
            target: "module",
            moduleKey: "black-box-page",
            path: "/replay/PAY-142",
        });
    });

    it("opens an issue at its Jira browse path", async () => {
        openMock.mockResolvedValue(undefined);

        await forgeClient.openIssue("PAY-142");

        expect(openMock).toHaveBeenCalledWith("/browse/PAY-142");
    });

    it("pushes a page path onto the Forge history", async () => {
        const push = vi.fn();
        createHistoryMock.mockResolvedValue({
            push,
            location: { pathname: "" },
        });

        await forgeClient.pushPath("/setup");

        expect(push).toHaveBeenCalledWith("/setup");
    });
});
