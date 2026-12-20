import { ShowcaseVariant } from "@/components/showcase/showcase-variant";
import { Tabs } from "@/components/ui/tabs";
import { TabsList } from "@/components/ui/tabs-list";
import { TabsTab } from "@/components/ui/tabs-tab";
import { PAGE_TABS, SHOWCASE_COPY } from "@/lib/constants";
import { Alert, Bolt, Play, Settings } from "@/lib/icons";
import { MOCK_INCIDENTS } from "@/lib/mocks/incidents";
import type { TabsSize, TabsVariant } from "@/lib/types";

const TAB_ICONS = {
    replay: <Play />,
    incidents: <Alert />,
    drill: <Bolt />,
    setup: <Settings />,
} as const;

const VARIANTS: [TabsVariant, TabsSize, string][] = [
    ["underline", "md", SHOWCASE_COPY.variant.underlineMd],
    ["underline", "sm", SHOWCASE_COPY.variant.underlineSm],
    ["pill", "md", SHOWCASE_COPY.variant.pillMd],
    ["pill", "sm", SHOWCASE_COPY.variant.pillSm],
];

export function ShowcaseTabs() {
    return (
        <div className="grid gap-4 md:grid-cols-2">
            {VARIANTS.map(([variant, size, label]) => (
                <ShowcaseVariant key={label} label={label}>
                    <Tabs defaultValue="incidents" variant={variant} size={size}>
                        <TabsList aria-label={SHOWCASE_COPY.tabsLabel}>
                            {PAGE_TABS.map((tab) => (
                                <TabsTab
                                    key={tab}
                                    value={tab}
                                    count={
                                        tab === "incidents"
                                            ? MOCK_INCIDENTS.length
                                            : undefined
                                    }
                                    dot={tab === "drill"}
                                    icon={TAB_ICONS[tab]}
                                >
                                    {SHOWCASE_COPY.tabs[tab]}
                                </TabsTab>
                            ))}
                        </TabsList>
                    </Tabs>
                </ShowcaseVariant>
            ))}
        </div>
    );
}
