import { invoke } from "@forge/bridge";
import { z } from "zod";
import { BRIDGE_REQUEST_FAILED } from "@/lib/constants";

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

export const forgeClient = {
    invoke: async <TData>(
        action: string,
        schema: z.ZodType<TData>,
        payload?: Record<string, unknown>,
    ): Promise<TData> => {
        const raw = await invoke(action, payload);
        const failure = failureEnvelopeSchema.safeParse(raw);
        if (failure.success) {
            throw new ForgeBridgeError(
                failure.data.code,
                failure.data.message,
            );
        }

        const success = z
            .object({ ok: z.literal(true), data: schema })
            .safeParse(raw);
        if (!success.success) {
            throw new ForgeBridgeError(
                "INVALID_RESPONSE",
                BRIDGE_REQUEST_FAILED,
            );
        }

        return success.data.data;
    },
};
