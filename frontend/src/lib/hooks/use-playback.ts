import { useEffect, useMemo, useReducer } from "react";
import { DEFAULT_TIME_MODE, PLAYBACK_TICK_MS } from "@/lib/constants";
import {
    currentFrame,
    framesUpTo,
    moneyAt,
    replayLength,
} from "@/lib/replay/frames";
import { playbackReducer } from "@/lib/replay/playback";
import type { ReplayFrame } from "@/lib/types/replay";

export const usePlayback = (frames: readonly ReplayFrame[]) => {
    const reducer = useMemo(() => playbackReducer(frames), [frames]);
    const [state, dispatch] = useReducer(reducer, {
        offset: 0,
        mode: DEFAULT_TIME_MODE,
        playing: false,
    });

    useEffect(() => {
        if (!state.playing) return;
        const timer = setInterval(
            () => dispatch({ type: "tick" }),
            PLAYBACK_TICK_MS,
        );
        return () => clearInterval(timer);
    }, [state.playing]);

    const view = useMemo(
        () => ({
            length: replayLength(frames, state.mode),
            visible: framesUpTo(frames, state.offset, state.mode),
            current: currentFrame(frames, state.offset, state.mode),
            money: moneyAt(frames, state.offset, state.mode),
        }),
        [frames, state.mode, state.offset],
    );

    return { ...state, ...view, dispatch };
};
