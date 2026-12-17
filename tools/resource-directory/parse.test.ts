import { describe, expect, it } from "vitest";
import { hostOf, parseSites } from "./parse.ts";

const page = (items: unknown[]) =>
    `<script type="application/ld+json">${JSON.stringify({
        "@type": "ItemList",
        itemListElement: items.map((item, position) => ({ item, position })),
    })}</script>`;

const site = (name: string, url: string, topic = "Micro-interactions") => ({
    "@type": "SoftwareApplication",
    applicationCategory: topic,
    description: `${name} description`,
    name,
    url,
});

describe("parseSites", () => {
    it("reads every listed site with its topic", () => {
        const sites = parseSites(
            page([site("Animata", "https://animata.design"), site("Vaul", "https://vaul.emilkowal.ski", "Headless primitives")]),
            "components",
        );
        expect(sites.map((s) => [s.name, s.topic, s.subgroup])).toEqual([
            ["Animata", "Micro-interactions", "components"],
            ["Vaul", "Headless primitives", "components"],
        ]);
    });

    it("drops stealth.pm's own pages and duplicates", () => {
        const sites = parseSites(
            page([site("Self", "https://www.stealth.pm/ui"), site("A", "https://a.dev"), site("A", "https://a.dev")]),
            "components",
        );
        expect(sites.map((s) => s.name)).toEqual(["A"]);
    });

    it("skips broken blocks", () => {
        expect(parseSites('<script type="application/ld+json">{oops</script>', "look")).toEqual([]);
    });
});

describe("hostOf", () => {
    it("strips www", () => {
        expect(hostOf("https://www.assistant-ui.com/docs")).toBe("assistant-ui.com");
    });
});
