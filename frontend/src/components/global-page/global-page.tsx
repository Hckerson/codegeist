import { PageTabs } from "@/components/global-page/page-tabs";
import { usePageRoute } from "@/lib/hooks/use-page-route";

export function GlobalPage({ path }: { path: string }) {
    const { route, navigate } = usePageRoute(path);
    return <PageTabs route={route} navigate={navigate} />;
}
