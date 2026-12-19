import { GlobalPage } from "@/components/global-page/global-page";
import { IssuePanel } from "@/components/issue-panel/issue-panel";
import { MODULE_KEYS } from "@/lib/constants";
import { useForgeContext } from "@/lib/hooks/use-forge-context";
import { useProductTheme } from "@/lib/hooks/use-product-theme";

export function App() {
    useProductTheme();
    const { data: context } = useForgeContext();
    if (!context) return null;
    if (context.moduleKey === MODULE_KEYS.issuePanel) {
        return <IssuePanel issueKey={context.issueKey} />;
    }
    return <GlobalPage path={context.path} />;
}
