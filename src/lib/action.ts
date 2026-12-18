import {
    ACTION_SCHEMAS,
    type ActionKey,
    type ActionOutput,
    type ActionPayload,
} from "../../shared/actions";
import { INVALID_PAYLOAD, RESOLVER_FAILED } from "./constants";

export type ActionError = { error: string };

export type ActionHandler<K extends ActionKey> = (
    payload: ActionPayload<K>,
) => ActionOutput<K> | Promise<ActionOutput<K>>;

export const defineAction =
    <K extends ActionKey>(action: K, handler: ActionHandler<K>) =>
    async (payload: unknown): Promise<ActionOutput<K> | ActionError> => {
        const parsed = ACTION_SCHEMAS[action].input.safeParse(payload ?? {});
        if (!parsed.success) {
            return { error: INVALID_PAYLOAD };
        }
        try {
            return await handler(parsed.data);
        } catch {
            return { error: RESOLVER_FAILED };
        }
    };
