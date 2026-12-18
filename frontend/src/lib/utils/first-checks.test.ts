import { describe, expect, it } from "vitest";
import { parseFirstChecks } from "@/lib/utils/first-checks";

describe("parseFirstChecks", () => {
    it("splits lines and strips list markers and blanks", () => {
        expect(
            parseFirstChecks("1. Check ack store\r\n\n- Pause retries\n  • Count duplicates  "),
        ).toEqual(["Check ack store", "Pause retries", "Count duplicates"]);
    });

    it("returns nothing for empty text", () => {
        expect(parseFirstChecks("  \n ")).toEqual([]);
    });
});
