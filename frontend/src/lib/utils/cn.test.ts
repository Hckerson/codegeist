import { describe, expect, it } from "vitest";
import { cn } from "@/lib/utils/cn";

describe("cn", () => {
    it("keeps a project type size beside a project text colour", () => {
        expect(cn("text-label text-text")).toBe("text-label text-text");
    });

    it("keeps a demo type size, radius, shadow and duration beside colours", () => {
        expect(
            cn(
                "text-stealth-12-5 text-text rounded-demo-lg shadow-soft duration-demo-150 tracking-demo-5",
            ),
        ).toBe(
            "text-stealth-12-5 text-text rounded-demo-lg shadow-soft duration-demo-150 tracking-demo-5",
        );
        expect(
            cn(
                "rounded-md duration-demo-300",
                "rounded-demo-lg duration-demo-75",
            ),
        ).toBe("rounded-demo-lg duration-demo-75");
    });

    it("keeps the code size beside a text colour", () => {
        expect(cn("text-code text-text")).toBe("text-code text-text");
    });

    it("lets a later type size win over an earlier one", () => {
        expect(cn("text-caption", "text-label")).toBe("text-label");
    });

    it("drops falsy values and flattens arrays", () => {
        const active = false;
        expect(cn("px-2", active && "bg-accent", ["py-1", null])).toBe(
            "px-2 py-1",
        );
    });

    it("lets a passed size replace a project size key", () => {
        expect(
            cn("h-nav-item w-sidebar", "h-control-lg w-sidebar-mobile"),
        ).toBe("h-control-lg w-sidebar-mobile");
    });

    it("lets a page width and aside size replace earlier ones", () => {
        expect(cn("max-w-prose", "max-w-page")).toBe("max-w-page");
        expect(cn("w-replay-sidebar top-shell", "w-page-aside top-0")).toBe(
            "w-page-aside top-0",
        );
    });

    it("resolves a state-driven class when the component passes its state", () => {
        const merged = cn("px-2", (state: { open: boolean }) =>
            state.open ? "px-4" : undefined,
        );
        expect(typeof merged).toBe("function");
        expect(
            (merged as (s: { open: boolean }) => string)({ open: true }),
        ).toBe("px-4");
    });
});
