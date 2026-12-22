import { lazy, Suspense } from "react";
import { MODULE_KEYS, SHOWCASE_PATH } from "@/lib/constants";
import { useForgeContext } from "@/lib/hooks/use-forge-context";
import { useProductTheme } from "@/lib/hooks/use-product-theme";

const GlobalPage = lazy(async () => ({
    default: (await import("@/components/global-page/global-page")).GlobalPage,
}));

const IssuePanel = lazy(async () => ({
    default: (await import("@/components/issue-panel/issue-panel")).IssuePanel,
}));

const ShowcasePage = import.meta.env.DEV
    ? lazy(async () => ({
          default: (await import("@/components/showcase/showcase-page"))
              .ShowcasePage,
      }))
    : null;

export function App() {
    useProductTheme();
    const { data: context } = useForgeContext();
    if (!context) return null;
    return (
        <Suspense fallback={null}>
            {context.moduleKey === MODULE_KEYS.issuePanel ? (
                <IssuePanel issueKey={context.issueKey} />
            ) : ShowcasePage && context.path === SHOWCASE_PATH ? (
                <ShowcasePage />
            ) : (
                <GlobalPage path={context.path} />
            )}
        </Suspense>
    );
}
