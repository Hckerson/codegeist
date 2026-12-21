import { invoke, router, view } from "@forge/bridge";
import { z } from "zod";
import {
    ACTION_SCHEMAS,
    type ActionInput,
    type ActionKey,
    type ActionOutput,
} from "@shared/actions";
import {
    BRIDGE_REQUEST_FAILED,
    JIRA_BROWSE_PATH,
    NAVIGATION_TARGET_MODULE,
} from "@/lib/constants";
import type { ForgeModuleKey, ForgeViewContext } from "@/lib/types/forge";

export class ForgeBridgeError extends Error {
    constructor(
        readonly code: string,
        message: string,
    ) {
        super(message);
    }
}

const failureEnvelopeSchema = z.object({
    ok: z.literal(false),
    code: z.string(),
    message: z.string(),
});

const successEnvelopeSchema = z.object({
    ok: z.literal(true),
    data: z.unknown(),
});

const viewContextSchema = z.object({
    moduleKey: z.string().min(1),
    extension: z
        .object({
            issue: z.object({ key: z.string().min(1) }).optional(),
        })
        .optional(),
});

let historyPromise: ReturnType<typeof view.createHistory> | undefined;

const pageHistory = () => {
    historyPromise ??= view.createHistory();
    return historyPromise;
};

export const forgeClient = {
    invoke: async <K extends ActionKey>(
        action: K,
        payload: ActionInput<K>,
    ): Promise<ActionOutput<K>> => {
        const raw = await invoke(action, payload);
        const failure = failureEnvelopeSchema.safeParse(raw);
        if (failure.success) {
            throw new ForgeBridgeError(failure.data.code, failure.data.message);
        }

        const envelope = successEnvelopeSchema.safeParse(raw);
        const data = envelope.success
            ? ACTION_SCHEMAS[action].output.safeParse(envelope.data.data)
            : null;
        if (!data?.success) {
            throw new ForgeBridgeError(
                "INVALID_RESPONSE",
                BRIDGE_REQUEST_FAILED,
            );
        }

        return data.data;
    },
    context: async (): Promise<ForgeViewContext> => {
        const parsed = viewContextSchema.safeParse(await view.getContext());
        if (!parsed.success) {
            throw new ForgeBridgeError(
                "INVALID_CONTEXT",
                BRIDGE_REQUEST_FAILED,
            );
        }
        const history = await view.createHistory().catch(() => null);
        return {
            moduleKey: parsed.data.moduleKey,
            issueKey: parsed.data.extension?.issue?.key ?? null,
            path: history?.location.pathname ?? "",
        };
    },
    pushPath: async (path: string) => {
        const history = await pageHistory();
        history.push(path);
    },
    listenPath: async (onPath: (path: string) => void) => {
        const history = await pageHistory();
        return history.listen((location) => {
            onPath(location.pathname);
        });
    },
    followProductTheme: () => view.theme.enable(),
    openModule: (moduleKey: ForgeModuleKey, path: string) =>
        router.navigate({ target: NAVIGATION_TARGET_MODULE, moduleKey, path }),
    openIssue: (issueKey: string) =>
        router.open(`${JIRA_BROWSE_PATH}${encodeURIComponent(issueKey)}`),
};
