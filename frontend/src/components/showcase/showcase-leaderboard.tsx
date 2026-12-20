import { LayoutGroup } from "motion/react";
import { Leaderboard } from "@/components/replay/leaderboard";
import { ShowcaseVariant } from "@/components/showcase/showcase-variant";
import { SHOWCASE_COPY } from "@/lib/constants";
import { showcaseEntries, showcaseMidOffset } from "@/lib/mocks/showcase";

const { variant, youId } = SHOWCASE_COPY;

const MID = showcaseEntries(showcaseMidOffset("real"), "real");

export function ShowcaseLeaderboard() {
    return (
        <div className="grid gap-4 md:grid-cols-2">
            <ShowcaseVariant label={variant.midPlayback}>
                <LayoutGroup id="showcase-mid">
                    <Leaderboard entries={MID} />
                </LayoutGroup>
            </ShowcaseVariant>
            <ShowcaseVariant label={variant.pinned}>
                <LayoutGroup id="showcase-pinned">
                    <Leaderboard entries={MID} youId={youId} limit={2} />
                </LayoutGroup>
            </ShowcaseVariant>
            <ShowcaseVariant label={variant.loading}>
                <Leaderboard entries={[]} loading />
            </ShowcaseVariant>
            <ShowcaseVariant label={variant.empty}>
                <Leaderboard entries={[]} />
            </ShowcaseVariant>
        </div>
    );
}
