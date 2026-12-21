import {
    DEFAULT_PAGE_TAB,
    PAGE_PATH_SEPARATOR,
    PAGE_TABS,
    SETUP_STEPS,
} from "@/lib/constants";
import type { PageRoute, PageTab, SetupStep } from "@/lib/types/forge";

const ISSUE_KEY = /^[A-Z][A-Z0-9_]+-\d+$/;

const isTab = (value: string | undefined): value is PageTab =>
    PAGE_TABS.some((tab) => tab === value);

const isStep = (value: string | undefined): value is SetupStep =>
    SETUP_STEPS.some((step) => step === value);

export const parsePagePath = (path: string): PageRoute => {
    const [tab, detail] = path.split(PAGE_PATH_SEPARATOR).filter(Boolean);
    if (tab === "setup") {
        return { tab, issueKey: null, step: isStep(detail) ? detail : null };
    }
    return {
        tab: isTab(tab) ? tab : DEFAULT_PAGE_TAB,
        issueKey: detail && ISSUE_KEY.test(detail) ? detail : null,
    };
};

export const pagePath = ({ tab, issueKey, step }: PageRoute) =>
    [tab, tab === "setup" ? step : issueKey]
        .filter(Boolean)
        .map((part) => `${PAGE_PATH_SEPARATOR}${part}`)
        .join("");
