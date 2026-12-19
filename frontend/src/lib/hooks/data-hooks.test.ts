import { act, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { invokeMock } = vi.hoisted(() => ({ invokeMock: vi.fn() }));

vi.mock("@/lib/forge-client", () => ({
    forgeClient: { invoke: invokeMock },
}));

import { useFingerprint } from "@/lib/hooks/use-fingerprint";
import { useReplay } from "@/lib/hooks/use-replay";
import { useSaveAntibody } from "@/lib/hooks/use-save-antibody";
import { useSeed } from "@/lib/hooks/use-seed";
import { useStage } from "@/lib/hooks/use-stage";
import { renderWithClient } from "@/lib/testing/render-with-client";

const invalidatedKeys = (spy: { mock: { calls: unknown[][] } }) =>
    spy.mock.calls.map(([filters]) =>
        filters && typeof filters === "object" && "queryKey" in filters
            ? filters.queryKey
            : null,
    );

describe("issue queries", () => {
    beforeEach(() => {
        invokeMock.mockResolvedValue([]);
    });

    it("stay idle and never call Forge without an issue key", () => {
        const replay = renderWithClient(() => useReplay(null));
        const fingerprint = renderWithClient(() => useFingerprint(null));

        expect(replay.result.current.fetchStatus).toBe("idle");
        expect(fingerprint.result.current.fetchStatus).toBe("idle");
        expect(invokeMock).not.toHaveBeenCalled();
    });

    it("call the matching action once a key exists", async () => {
        const { result } = renderWithClient(() => useFingerprint("PAY-142"));

        await waitFor(() => expect(result.current.isSuccess).toBe(true));
        expect(invokeMock).toHaveBeenCalledWith("matchFingerprint", {
            issueKey: "PAY-142",
        });
    });
});

describe("mutations refresh the lists they change", () => {
    beforeEach(() => {
        invokeMock.mockResolvedValue({});
    });

    it("seed refreshes incidents and single responders", async () => {
        const { client, result } = renderWithClient(() => useSeed());
        const spy = vi.spyOn(client, "invalidateQueries");

        await act(() =>
            result.current.mutateAsync({ projectKey: "PAY", spaceKey: "OPS" }),
        );

        expect(invokeMock).toHaveBeenCalledWith("seedWorkspace", {
            projectKey: "PAY",
            spaceKey: "OPS",
        });
        expect(invalidatedKeys(spy)).toEqual([
            ["listIncidents"],
            ["listSingleResponders"],
        ]);
    });

    it("stage refreshes incidents", async () => {
        const { client, result } = renderWithClient(() => useStage());
        const spy = vi.spyOn(client, "invalidateQueries");

        await act(() => result.current.mutateAsync({ projectKey: "PAY" }));

        expect(invalidatedKeys(spy)).toEqual([["listIncidents"]]);
    });

    it("save antibody refreshes matches and incidents", async () => {
        const { client, result } = renderWithClient(() => useSaveAntibody());
        const spy = vi.spyOn(client, "invalidateQueries");

        await act(() =>
            result.current.mutateAsync({
                issueKey: "PAY-142",
                rootCauseStep: null,
                firstChecks: ["Check the ack store"],
            }),
        );

        expect(invalidatedKeys(spy)).toEqual([
            ["matchFingerprint"],
            ["listIncidents"],
        ]);
    });
});
