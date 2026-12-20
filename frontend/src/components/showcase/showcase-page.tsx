import type { ComponentType } from "react";
import { ShowcaseEmpty } from "@/components/showcase/showcase-empty";
import { ShowcaseError } from "@/components/showcase/showcase-error";
import { ShowcaseLanes } from "@/components/showcase/showcase-lanes";
import { ShowcaseLeaderboard } from "@/components/showcase/showcase-leaderboard";
import { ShowcaseLive } from "@/components/showcase/showcase-live";
import { ShowcaseMeter } from "@/components/showcase/showcase-meter";
import { ShowcaseScrubber } from "@/components/showcase/showcase-scrubber";
import { ShowcaseSection } from "@/components/showcase/showcase-section";
import { ShowcaseSegmented } from "@/components/showcase/showcase-segmented";
import { ShowcaseSkeleton } from "@/components/showcase/showcase-skeleton";
import { ShowcaseTabs } from "@/components/showcase/showcase-tabs";
import {
    SHOWCASE_COPY,
    SHOWCASE_ITEMS,
    SHOWCASE_ONLY_PARAM,
} from "@/lib/constants";

const DEMOS: readonly ComponentType[] = [
    ShowcaseTabs,
    ShowcaseScrubber,
    ShowcaseSegmented,
    ShowcaseMeter,
    ShowcaseSkeleton,
    ShowcaseEmpty,
    ShowcaseError,
    ShowcaseLive,
    ShowcaseLeaderboard,
    ShowcaseLanes,
];

export function ShowcasePage() {
    const only = Number(
        new URLSearchParams(location.search).get(SHOWCASE_ONLY_PARAM),
    );
    const shown = SHOWCASE_ITEMS.map((item, index) => ({
        item,
        index,
        Demo: DEMOS[index],
    })).filter(({ index }) => !only || index + 1 === only);
    return (
        <main className="mx-auto flex w-full max-w-6xl min-w-0 flex-col gap-10 p-6">
            {only ? null : (
                <header className="flex flex-col gap-2">
                    <h1 className="text-h3 text-text m-0">
                        {SHOWCASE_COPY.title}
                    </h1>
                    <p className="text-text-muted m-0">
                        {SHOWCASE_COPY.subtitle}
                    </p>
                </header>
            )}
            {shown.map(({ item, index, Demo }) =>
                Demo ? (
                    <ShowcaseSection key={item.id} item={item} index={index}>
                        <Demo />
                    </ShowcaseSection>
                ) : null,
            )}
        </main>
    );
}
