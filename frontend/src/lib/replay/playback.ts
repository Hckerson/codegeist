import { PLAYBACK_MINUTES_PER_TICK } from "@/lib/constants";
import {
    convertOffset,
    offsetAfter,
    offsetBefore,
    replayLength,
} from "@/lib/replay/frames";
import type { ReplayFrame, TimeMode } from "@/lib/types/replay";

export type PlaybackState = {
    offset: number;
    mode: TimeMode;
    playing: boolean;
};

export type PlaybackAction =
    | { type: "tick" }
    | { type: "seek"; offset: number }
    | { type: "step"; direction: "back" | "forward" }
    | { type: "toggle" }
    | { type: "mode"; mode: TimeMode };

export const playbackReducer =
    (frames: readonly ReplayFrame[]) =>
    (state: PlaybackState, action: PlaybackAction): PlaybackState => {
        const end = replayLength(frames, state.mode);
        const clamp = (offset: number) => Math.min(Math.max(offset, 0), end);
        switch (action.type) {
            case "tick": {
                const offset = clamp(state.offset + PLAYBACK_MINUTES_PER_TICK);
                return { ...state, offset, playing: offset < end };
            }
            case "seek":
                return { ...state, offset: clamp(action.offset) };
            case "step": {
                const next =
                    action.direction === "forward"
                        ? offsetAfter(frames, state.offset, state.mode)
                        : offsetBefore(frames, state.offset, state.mode);
                return { ...state, offset: next ?? state.offset, playing: false };
            }
            case "toggle":
                return {
                    ...state,
                    playing: !state.playing,
                    offset: !state.playing && state.offset >= end ? 0 : state.offset,
                };
            case "mode":
                return {
                    ...state,
                    mode: action.mode,
                    offset: convertOffset(
                        frames,
                        state.offset,
                        state.mode,
                        action.mode,
                    ),
                };
        }
    };
