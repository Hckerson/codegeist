import { describe, expect, it } from "vitest";
import { z } from "zod";
import { INVALID_PAYLOAD } from "./constants.ts";
import { fail, ok, parsePayload } from "./result.ts";

const sampleSchema = z.object({ issueKey: z.string().min(1) });

describe("resolver result helpers", () => {
    it("wraps valid payloads in an ok envelope", () => {
        expect(parsePayload(sampleSchema, { issueKey: "PAY-42" })).toEqual(
            ok({ issueKey: "PAY-42" }),
        );
    });

    it("rejects malformed payloads with a typed failure envelope", () => {
        expect(parsePayload(sampleSchema, { issueKey: "" })).toEqual(
            fail("INVALID_PAYLOAD", INVALID_PAYLOAD),
        );
    });
});
