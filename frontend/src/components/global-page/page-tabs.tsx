import { Suspense } from "react";
import { AppHeader } from "@/components/global-page/app-header";
import {
    DrillView,
    IncidentsView,
    prefetchViews,
    ReplayView,
    SetupView,
} from "@/components/global-page/lazy-views";
import { ShellContainer } from "@/components/global-page/shell-container";
import { ViewFallback } from "@/components/global-page/view-fallback";
import { Tabs } from "@/components/ui/tabs";
import { TabsList } from "@/components/ui/tabs-list";
import { TabsPanel } from "@/components/ui/tabs-panel";
import { TabsPanels } from "@/components/ui/tabs-panels";
import { TabsTab } from "@/components/ui/tabs-tab";
import { PAGE_TABS, TAB_COPY } from "@/lib/constants";
import { useWhenIdle } from "@/lib/hooks/use-when-idle";
import type { PageRoute, PageTab } from "@/lib/types/forge";

const isPageTab = (value: unknown): value is PageTab =>
    PAGE_TABS.some((tab) => tab === value);

export function PageTabs({
    route,
    navigate,
}: {
    route: PageRoute;
    navigate: (next: PageRoute) => void;
}) {
    useWhenIdle(prefetchViews);
    return (
        <Tabs
            value={route.tab}
            onValueChange={(tab) => {
                if (isPageTab(tab) && tab !== route.tab) {
                    navigate({ tab, issueKey: null });
                }
            }}
        >
            <AppHeader
                tabs={
                    <TabsList aria-label={TAB_COPY.label}>
                        {PAGE_TABS.map((tab) => (
                            <TabsTab key={tab} value={tab}>
                                {TAB_COPY[tab]}
                            </TabsTab>
                        ))}
                    </TabsList>
                }
            />
            <main className="min-w-0">
                <ShellContainer className="py-6 md:py-8">
                    <TabsPanels>
                        <TabsPanel value="replay">
                            <Suspense fallback={<ViewFallback />}>
                                <ReplayView route={route} navigate={navigate} />
                            </Suspense>
                        </TabsPanel>
                        <TabsPanel value="incidents">
                            <Suspense fallback={<ViewFallback />}>
                                <IncidentsView
                                    onOpen={(issueKey) =>
                                        navigate({ tab: "replay", issueKey })
                                    }
                                    onStage={() =>
                                        navigate({
                                            tab: "setup",
                                            issueKey: null,
                                            step: "stage",
                                        })
                                    }
                                />
                            </Suspense>
                        </TabsPanel>
                        <TabsPanel value="drill">
                            <Suspense fallback={<ViewFallback />}>
                                <DrillView route={route} navigate={navigate} />
                            </Suspense>
                        </TabsPanel>
                        <TabsPanel value="setup">
                            <Suspense fallback={<ViewFallback />}>
                                <SetupView step={route.step ?? null} />
                            </Suspense>
                        </TabsPanel>
                    </TabsPanels>
                </ShellContainer>
            </main>
        </Tabs>
    );
}
