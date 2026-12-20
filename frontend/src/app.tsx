import { lazy, Suspense } from "react";
import { GlobalPage } from "@/components/global-page/global-page";
import { IssuePanel } from "@/components/issue-panel/issue-panel";
import { MODULE_KEYS, SHOWCASE_PATH } from "@/lib/constants";
import { useForgeContext } from "@/lib/hooks/use-forge-context";
import { useProductTheme } from "@/lib/hooks/use-product-theme";

const ShowcasePage = import.meta.env.DEV
    ? lazy(() =>
          import("@/components/showcase/showcase-page").then((module) => ({
              default: module.ShowcasePage,
          })),
      )
    : null;

export function App() {
    useProductTheme();
    const { data: context } = useForgeContext();
    if (!context) return null;
    if (context.moduleKey === MODULE_KEYS.issuePanel) {
        return <IssuePanel issueKey={context.issueKey} />;
    }
    if (ShowcasePage && context.path === SHOWCASE_PATH) {
        return (
            <Suspense fallback={null}>
                <ShowcasePage />
            </Suspense>
        );
    }
    return <GlobalPage path={context.path} />;
}
