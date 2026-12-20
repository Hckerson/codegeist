import { useState } from "react";
import { ReplayLanes } from "@/components/replay/replay-lanes";
import { ShowcaseVariant } from "@/components/showcase/showcase-variant";
import { SHOWCASE_COPY } from "@/lib/constants";
import {
    SHOWCASE_FRAMES,
    showcaseLength,
    showcaseMidOffset,
} from "@/lib/mocks/showcase";

const REAL = showcaseLength("real");

const EVENT = showcaseLength("event");

export function ShowcaseLanes() {
    const [real, setReal] = useState(showcaseMidOffset("real"));
    const [event, setEvent] = useState(EVENT);
    return (
        <div className="grid gap-4 xl:grid-cols-2">
            <ShowcaseVariant label={SHOWCASE_COPY.variant.midPlayback}>
                <ReplayLanes
                    frames={SHOWCASE_FRAMES}
                    offset={real}
                    length={REAL}
                    mode="real"
                    onSeek={setReal}
                />
            </ShowcaseVariant>
            <ShowcaseVariant label={SHOWCASE_COPY.variant.complete}>
                <ReplayLanes
                    frames={SHOWCASE_FRAMES}
                    offset={event}
                    length={EVENT}
                    mode="event"
                    onSeek={setEvent}
                />
            </ShowcaseVariant>
        </div>
    );
}
