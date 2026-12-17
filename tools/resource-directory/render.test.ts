import { describe, expect, it } from "vitest";
import type { Site } from "./parse.ts";
import { parsePermanentBans } from "./ledger.ts";
import { renderDirectory } from "./render.ts";

const site: Site = {
    description: "Animated parts",
    host: "a.dev",
    name: "A",
    subgroup: "components",
    topic: "Micro-interactions",
    url: "https://a.dev",
};

describe("renderDirectory", () => {
    it("adds a source's layers to its row", () => {
        const output = renderDirectory([site], ["components"], {
            A: { status: "vetted", layers: "3, micro" },
        });
        expect(output).toContain("| vetted | pagecraft (ui-sources); layers 3, micro |");
    });

    it("lists sources stealth.pm lacks in their own section, by name", () => {
        const output = renderDirectory([site], ["components"], {}, [
            { name: "Zed", url: "https://z.dev", kind: "registry", status: "vetted", layers: "9", description: "Bands" },
            { name: "Bee", url: "https://b.dev", kind: "registry", status: "vetted", layers: "12", description: "Chrome" },
        ]);
        const section = output.split("## Added outside Stealth (2)")[1] ?? "";
        expect(section.indexOf("[Bee]")).toBeLessThan(section.indexOf("[Zed]"));
        expect(section).toContain("| pagecraft (ui-sources); layers 9 | Bands |");
    });

    it("adds no section when there is nothing to add", () => {
        expect(renderDirectory([site], ["components"], {})).not.toContain("Added outside Stealth");
    });
    it("leaves banned and lint-banned sources out", () => {
        const output = renderDirectory([site], ["components"], { A: { status: "lint-banned" } }, [
            { name: "Zed", url: "https://z.dev", kind: "registry", status: "ledger: permanently banned (2026-12-12)", description: "Gone" },
        ]);
        expect(output).not.toContain("[A]");
        expect(output).not.toContain("Zed");
    });
    it("leaves out a source the ledger bans, by name or by its site, with no status change", () => {
        const ledger = parsePermanentBans(
            "## Permanent ban\n\n| Source | Kind | Why | Date | Still to replace |\n| --- | --- | --- | --- | --- |\n| a (`@a`, [a.dev](https://www.a.dev)) | Component registry | Owner | 2026-12-12 | Nothing |\n| Bee (`@bee`) | Component registry | Owner | 2026-12-12 | Nothing |",
        );
        const output = renderDirectory(
            [site, { ...site, name: "Kept", host: "k.dev", url: "https://k.dev" }],
            ["components"],
            {},
            [{ name: "Bee", url: "https://b.dev", kind: "registry", status: "vetted", description: "Chrome" }],
            ledger,
        );
        expect(output).not.toContain("[A]");
        expect(output).not.toContain("[Bee]");
        expect(output).toContain("[Kept]");
    });
    it("bans only the repository a ledger row links on a shared code host, never the whole host", () => {
        const ledger = parsePermanentBans(
            "## Permanent ban\n\n| Source | Kind | Why | Date | Still to replace |\n| --- | --- | --- | --- | --- |\n| Paddle UI (`@paddle`, [github.com/PaddleHQ/paddle-ui](https://github.com/PaddleHQ/paddle-ui)) | Component registry | Owner | 2026-12-13 | Nothing |",
        );
        const onGithub = (name: string, url: string): Site => ({ ...site, name, host: "github.com", url });
        const output = renderDirectory(
            [
                onGithub("Paddle fork page", "https://github.com/PaddleHQ/paddle-ui/tree/main"),
                onGithub("Liveline", "https://github.com/benjitaylor/liveline"),
            ],
            ["components"],
            {},
            [],
            ledger,
        );
        expect(output).not.toContain("[Paddle fork page]");
        expect(output).toContain("[Liveline]");
    });
});
