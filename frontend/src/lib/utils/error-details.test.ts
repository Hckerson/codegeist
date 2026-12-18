import { describe, expect, it } from "vitest";
import { COMMON_COPY } from "@/lib/constants";
import { errorDetails } from "@/lib/utils/error-details";

class CodedError extends Error {
    constructor(
        readonly code: string,
        message: string,
    ) {
        super(message);
    }
}

describe("errorDetails", () => {
    it("keeps a bridge error's code and message verbatim", () => {
        expect(errorDetails(new CodedError("UPSTREAM_401", "Unauthorized"))).toEqual({
            code: "UPSTREAM_401",
            message: "Unauthorized",
        });
    });

    it("has no code for a plain error", () => {
        expect(errorDetails(new Error("boom"))).toEqual({
            code: null,
            message: "boom",
        });
    });

    it("falls back to the common copy for non-errors", () => {
        expect(errorDetails("nope")).toEqual({
            code: null,
            message: COMMON_COPY.error,
        });
    });
});
