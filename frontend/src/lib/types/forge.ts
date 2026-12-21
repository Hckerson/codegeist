import type { MODULE_KEYS, PAGE_TABS, SETUP_STEPS } from "@/lib/constants";
import type { ActionOutput } from "@shared/actions";

export type HealthPayload = ActionOutput<"health">;

export type ForgeEnvelope<TData> =
    { ok: true; data: TData } | { ok: false; code: string; message: string };

export type ForgeModuleKey = (typeof MODULE_KEYS)[keyof typeof MODULE_KEYS];

export type ForgeViewContext = {
    moduleKey: string;
    issueKey: string | null;
    path: string;
};

export type PageTab = (typeof PAGE_TABS)[number];

export type SetupStep = (typeof SETUP_STEPS)[number];

export type PageRoute = {
    tab: PageTab;
    issueKey: string | null;
    step?: SetupStep | null | undefined;
};
