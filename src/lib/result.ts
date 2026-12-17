import type { z } from "zod";
import { INVALID_PAYLOAD } from "./constants.ts";

export type ResolverResult<TData> =
    | { ok: true; data: TData }
    | { ok: false; code: string; message: string };

export const ok = <TData>(data: TData): ResolverResult<TData> => ({
    ok: true,
    data,
});

export const fail = (code: string, message: string): ResolverResult<never> => ({
    ok: false,
    code,
    message,
});

export const parsePayload = <TInput>(
    schema: z.ZodType<TInput>,
    payload: unknown,
): ResolverResult<TInput> => {
    const parsed = schema.safeParse(payload);
    return parsed.success
        ? ok(parsed.data)
        : fail("INVALID_PAYLOAD", INVALID_PAYLOAD);
};
