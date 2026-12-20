import { useState } from "react";
import { ShowcaseVariant } from "@/components/showcase/showcase-variant";
import { MediaScrubber } from "@/components/ui/media-scrubber";
import { SHOWCASE_COPY } from "@/lib/constants";
import {
    showcaseChapters,
    showcaseLength,
    showcaseMidOffset,
} from "@/lib/mocks/showcase";

const LENGTH = showcaseLength("real");

export function ShowcaseScrubber() {
    const [offset, setOffset] = useState(showcaseMidOffset("real"));
    return (
        <div className="grid gap-4">
            <ShowcaseVariant label={SHOWCASE_COPY.variant.chapters}>
                <MediaScrubber
                    aria-label={SHOWCASE_COPY.scrubberLabel}
                    duration={LENGTH}
                    value={offset}
                    onValueChange={setOffset}
                    chapters={showcaseChapters("real")}
                    buffered={Math.round(LENGTH * 0.8)}
                    keyStep={1}
                    largeKeyStep={10}
                />
            </ShowcaseVariant>
            <div className="grid gap-4 md:grid-cols-2">
                <ShowcaseVariant label={SHOWCASE_COPY.variant.plain}>
                    <MediaScrubber
                        aria-label={SHOWCASE_COPY.scrubberLabel}
                        duration={LENGTH}
                        defaultValue={Math.round(LENGTH * 0.3)}
                    />
                </ShowcaseVariant>
                <ShowcaseVariant label={SHOWCASE_COPY.variant.disabled}>
                    <MediaScrubber
                        aria-label={SHOWCASE_COPY.scrubberLabel}
                        duration={LENGTH}
                        defaultValue={Math.round(LENGTH * 0.7)}
                        chapters={showcaseChapters("real")}
                        disabled
                    />
                </ShowcaseVariant>
            </div>
        </div>
    );
}
