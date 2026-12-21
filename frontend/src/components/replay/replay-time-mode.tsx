import {
    SegmentedControl,
    SegmentedControlItem,
} from "@/components/ui/segmented-control";
import { REPLAY_COPY, TIME_MODES } from "@/lib/constants";
import type { TimeMode } from "@/lib/types/replay";

const isTimeMode = (value: string): value is TimeMode =>
    TIME_MODES.some((mode) => mode === value);

type ReplayTimeModeProps = {
    mode: TimeMode;
    onModeChange: (mode: TimeMode) => void;
};

export function ReplayTimeMode({ mode, onModeChange }: ReplayTimeModeProps) {
    return (
        <SegmentedControl
            aria-label={REPLAY_COPY.timeMode}
            size="sm"
            value={mode}
            onValueChange={(next) => {
                if (isTimeMode(next)) onModeChange(next);
            }}
        >
            {TIME_MODES.map((timeMode) => (
                <SegmentedControlItem key={timeMode} value={timeMode}>
                    {REPLAY_COPY.timeModes[timeMode]}
                </SegmentedControlItem>
            ))}
        </SegmentedControl>
    );
}
