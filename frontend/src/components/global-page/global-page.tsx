import { SetupView } from "@/components/global-page/setup-view";

export function GlobalPage({ path }: { path: string }) {
    return (
        <main data-path={path}>
            <SetupView />
        </main>
    );
}
