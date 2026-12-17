import { z } from "zod";

export const healthPayloadSchema = z.object({
    status: z.literal("ok"),
    runtime: z.literal("forge"),
});

export type HealthPayload = z.infer<typeof healthPayloadSchema>;

export type ForgeEnvelope<TData> =
    | { ok: true; data: TData }
    | { ok: false; code: string; message: string };
