import { ShowcaseVariant } from "@/components/showcase/showcase-variant";
import {
    SegmentedControl,
    SegmentedControlItem,
} from "@/components/ui/segmented-control";
import { REPLAY_COPY, SHOWCASE_COPY, TIME_MODES } from "@/lib/constants";
import { Clock, Hash } from "@/lib/icons";

const MODE_ICONS = { real: <Clock />, event: <Hash /> } as const;

const FILTERS = ["all", "live", "resolved", "archived"] as const;

export function ShowcaseSegmented() {
    return (
        <div className="grid gap-4 md:grid-cols-3">
            {(["sm", "md"] as const).map((size) => (
                <ShowcaseVariant
                    key={size}
                    label={SHOWCASE_COPY.variant[size]}
                    className="items-start"
                >
                    <SegmentedControl
                        aria-label={SHOWCASE_COPY.segmentedLabel}
                        size={size}
                        defaultValue="real"
                    >
                        {TIME_MODES.map((mode) => (
                            <SegmentedControlItem
                                key={mode}
                                value={mode}
                                icon={MODE_ICONS[mode]}
                            >
                                {REPLAY_COPY.timeModes[mode]}
                            </SegmentedControlItem>
                        ))}
                    </SegmentedControl>
                </ShowcaseVariant>
            ))}
            <ShowcaseVariant label={SHOWCASE_COPY.variant.fill}>
                <SegmentedControl
                    aria-label={SHOWCASE_COPY.filterLabel}
                    defaultValue="live"
                    fill
                >
                    {FILTERS.map((filter) => (
                        <SegmentedControlItem
                            key={filter}
                            value={filter}
                            disabled={filter === "archived"}
                        >
                            {SHOWCASE_COPY.filters[filter]}
                        </SegmentedControlItem>
                    ))}
                </SegmentedControl>
            </ShowcaseVariant>
        </div>
    );
}
