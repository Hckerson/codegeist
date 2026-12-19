import { act, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { invokeMock, MockBridgeError } = vi.hoisted(() => {
    class MockBridgeError extends Error {
        constructor(
            readonly code: string,
            message: string,
        ) {
            super(message);
        }
    }
    return { invokeMock: vi.fn(), MockBridgeError };
});

vi.mock("@/lib/forge-client", () => ({
    forgeClient: { invoke: invokeMock },
    ForgeBridgeError: MockBridgeError,
}));

import { useDrillSession } from "@/lib/hooks/use-drill-session";
import { renderWithClient } from "@/lib/testing/render-with-client";

describe("useDrillSession", () => {
    beforeEach(() => {
        invokeMock.mockReset();
    });

    it("treats a route key that is not a drill as the incident to drill", async () => {
        invokeMock.mockRejectedValue(
            new MockBridgeError("UPSTREAM_404", "Not a drill"),
        );
        const { result } = renderWithClient(() =>
            useDrillSession({ tab: "drill", issueKey: "PAY-142" }, vi.fn()),
        );

        await waitFor(() => expect(result.current.incidentKey).toBe("PAY-142"));
        expect(result.current.drillKey).toBeNull();
        expect(invokeMock).toHaveBeenCalledTimes(1);
    });

    it("keeps a real drill key and reads the drill", async () => {
        invokeMock.mockResolvedValue({
            drillKey: "PAY-200",
            status: "done",
            score: null,
            stepCount: 5,
            ticketsArrived: 5,
        });
        const { result } = renderWithClient(() =>
            useDrillSession({ tab: "drill", issueKey: "PAY-200" }, vi.fn()),
        );

        await waitFor(() => expect(result.current.drill.isSuccess).toBe(true));
        expect(result.current).toMatchObject({
            drillKey: "PAY-200",
            incidentKey: null,
        });
    });

    it("navigates to the new drill once it starts", async () => {
        const navigate = vi.fn();
        invokeMock.mockResolvedValue({
            drillKey: "PAY-201",
            startedAt: "2026-12-19T10:00:00+01:00",
        });
        const { result } = renderWithClient(() =>
            useDrillSession({ tab: "incidents", issueKey: null }, navigate),
        );

        act(() => result.current.startDrill("PAY-142"));

        await waitFor(() =>
            expect(navigate).toHaveBeenCalledWith({
                tab: "drill",
                issueKey: "PAY-201",
            }),
        );
        expect(invokeMock).toHaveBeenCalledWith("startDrill", {
            incidentKey: "PAY-142",
        });
    });
});
