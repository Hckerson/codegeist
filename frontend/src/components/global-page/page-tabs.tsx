import { DrillView } from "@/components/drill/drill-view";
import { SetupView } from "@/components/global-page/setup-view";
import { IncidentsView } from "@/components/incidents/incidents-view";
import { ReplayView } from "@/components/replay/replay-view";
import { Tabs } from "@/components/ui/tabs";
import { TabsList } from "@/components/ui/tabs-list";
import { TabsPanel } from "@/components/ui/tabs-panel";
import { TabsPanels } from "@/components/ui/tabs-panels";
import { TabsTab } from "@/components/ui/tabs-tab";
import { PAGE_TABS, TAB_COPY } from "@/lib/constants";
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
    return (
        <Tabs
            value={route.tab}
            onValueChange={(tab) => {
                if (isPageTab(tab) && tab !== route.tab) {
                    navigate({ tab, issueKey: null });
                }
            }}
            className="gap-6"
        >
            <TabsList aria-label={TAB_COPY.label}>
                {PAGE_TABS.map((tab) => (
                    <TabsTab key={tab} value={tab}>
                        {TAB_COPY[tab]}
                    </TabsTab>
                ))}
            </TabsList>
            <TabsPanels>
                <TabsPanel value="replay">
                    <ReplayView route={route} navigate={navigate} />
                </TabsPanel>
                <TabsPanel value="incidents">
                    <IncidentsView
                        onOpen={(issueKey) =>
                            navigate({ tab: "replay", issueKey })
                        }
                    />
                </TabsPanel>
                <TabsPanel value="drill">
                    <DrillView route={route} navigate={navigate} />
                </TabsPanel>
                <TabsPanel value="setup">
                    <SetupView />
                </TabsPanel>
            </TabsPanels>
        </Tabs>
    );
}
