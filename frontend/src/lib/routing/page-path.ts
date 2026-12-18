import {
    DEFAULT_PAGE_TAB,
    PAGE_PATH_SEPARATOR,
    PAGE_TABS,
} from "@/lib/constants";
import type { PageRoute, PageTab } from "@/lib/types/forge";

const ISSUE_KEY = /^[A-Z][A-Z0-9_]+-\d+$/;

const isTab = (value: string | undefined): value is PageTab =>
    PAGE_TABS.some((tab) => tab === value);

export const parsePagePath = (path: string): PageRoute => {
    const [tab, issueKey] = path.split(PAGE_PATH_SEPARATOR).filter(Boolean);
    return {
        tab: isTab(tab) ? tab : DEFAULT_PAGE_TAB,
        issueKey: issueKey && ISSUE_KEY.test(issueKey) ? issueKey : null,
    };
};

export const pagePath = ({ tab, issueKey }: PageRoute) =>
    [tab, issueKey]
        .filter(Boolean)
        .map((part) => `${PAGE_PATH_SEPARATOR}${part}`)
        .join("");
