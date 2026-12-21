import type { ReactNode } from "react";
import { AppMark } from "@/components/global-page/app-mark";
import { ShellContainer } from "@/components/global-page/shell-container";
import { ShellStatus } from "@/components/global-page/shell-status";

export function AppHeader({ tabs }: { tabs: ReactNode }) {
    return (
        <header className="bg-background z-sticky after:bg-border relative after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px md:sticky md:top-0">
            <ShellContainer className="md:h-shell grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-end">
                <div className="col-start-1 row-start-1 flex h-12 items-center md:h-10">
                    <AppMark />
                </div>
                <div className="col-span-2 row-start-2 min-w-0 md:col-span-1 md:col-start-2 md:row-start-1">
                    {tabs}
                </div>
                <div className="col-start-2 row-start-1 flex h-12 items-center justify-end md:col-start-3 md:h-10">
                    <ShellStatus />
                </div>
            </ShellContainer>
        </header>
    );
}
