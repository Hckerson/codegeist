import { describe, expect, it } from "vitest";
import { initials } from "@/lib/utils/initials";

describe("initials", () => {
    it("takes the first and last word", () => {
        expect(initials("Maya Okafor Lee")).toBe("ML");
    });

    it("splits on dots and underscores", () => {
        expect(initials("maya.okafor")).toBe("MO");
        expect(initials("dev_ops")).toBe("DO");
    });

    it("uses one letter for one word and nothing for blank", () => {
        expect(initials("  maya ")).toBe("M");
        expect(initials("   ")).toBe("");
    });

    it("keeps whole code points", () => {
        expect(initials("😀 bot")).toBe("😀B");
    });
});
