import {
    ACTION_SCHEMAS,
    type ActionKey,
    type ActionOutput,
    type ActionPayload,
} from "../../shared/actions";
import { RESOLVER_FAILED } from "./constants";
import { fail, ok, parsePayload, type ResolverResult } from "./result";
import { SourceError } from "./sources/jira";

export type ResolverContext = Record<string, unknown>;

export type ResolverRequest = {
    payload?: unknown;
    context?: ResolverContext;
};

export type ResolverHandler<K extends ActionKey> = (
    payload: ActionPayload<K>,
    context: ResolverContext,
) => ActionOutput<K> | Promise<ActionOutput<K>>;

export const defineResolver =
    <K extends ActionKey>(action: K, handler: ResolverHandler<K>) =>
    async (
        request: ResolverRequest,
    ): Promise<ResolverResult<ActionOutput<K>>> => {
        const parsed = parsePayload(
            ACTION_SCHEMAS[action].input,
            request.payload ?? {},
        );
        if (!parsed.ok) {
            return parsed;
        }

        try {
            return ok(await handler(parsed.data, request.context ?? {}));
        } catch (error) {
            return error instanceof SourceError
                ? fail(`UPSTREAM_${error.status}`, error.message)
                : fail("INTERNAL", RESOLVER_FAILED);
        }
    };
