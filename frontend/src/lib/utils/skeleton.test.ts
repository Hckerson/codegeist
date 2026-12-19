import { describe, expect, it } from "vitest";
import { cssLength, pickWidth } from "@/lib/utils/skeleton";

describe("cssLength", () => {
    it("turns numbers into pixels and passes strings through", () => {
        expect(cssLength(12)).toBe("12px");
        expect(cssLength("40%")).toBe("40%");
        expect(cssLength(undefined)).toBeUndefined();
    });
});

describe("pickWidth", () => {
    it("cycles through the preset widths", () => {
        expect(pickWidth(0)).toBe(72);
        expect(pickWidth(10)).toBe(72);
        expect(pickWidth(3)).toBe(64);
    });
});
