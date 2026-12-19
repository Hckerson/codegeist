import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PLAYBACK_TICK_MS } from "@/lib/constants";
import { usePlayback } from "@/lib/hooks/use-playback";
import { MOCK_REPLAY } from "@/lib/mocks/replay";

const { frames } = MOCK_REPLAY;

describe("usePlayback", () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it("advances one tick per interval while playing", () => {
        const { result } = renderHook(() => usePlayback(frames));

        act(() => result.current.dispatch({ type: "toggle" }));
        act(() => vi.advanceTimersByTime(PLAYBACK_TICK_MS * 12));

        expect(result.current.playing).toBe(true);
        expect(result.current.offset).toBe(12);
        expect(result.current.current?.event.summary).toMatch(/duplicate/);
    });

    it("stops the clock at the end of the replay", () => {
        const { result } = renderHook(() => usePlayback(frames));

        act(() => result.current.dispatch({ type: "seek", offset: 121 }));
        act(() => result.current.dispatch({ type: "toggle" }));
        act(() => vi.advanceTimersByTime(PLAYBACK_TICK_MS * 5));

        expect(result.current).toMatchObject({ offset: 122, playing: false });
        expect(vi.getTimerCount()).toBe(0);
    });

    it("does not tick while paused", () => {
        const { result } = renderHook(() => usePlayback(frames));

        act(() => vi.advanceTimersByTime(PLAYBACK_TICK_MS * 10));

        expect(result.current.offset).toBe(0);
    });
});
