import { readFileSync, writeFileSync } from "node:fs";
import { parsePermanentBans } from "./ledger.ts";
import { parseSites } from "./parse.ts";
import { type Addition, type Override, renderDirectory, SOURCE } from "./render.ts";
import { SUBGROUPS, TOPICS } from "./topics.ts";

const OUTPUT = "docs/resource-directory.md";
const OVERRIDES = "tools/resource-directory/overrides.json";
const ADDITIONS = "tools/resource-directory/additions.json";
const LEDGER = "docs/source-ledger.md";
const CHECK = process.argv.includes("--check");

const fetchPage = async (subgroup: string) => {
    const response = await fetch(`${SOURCE}/${subgroup}`, {
        headers: { "User-Agent": "next-setup resource directory" },
    });
    if (!response.ok) throw new Error(`${subgroup}: HTTP ${response.status}`);
    return parseSites(await response.text(), subgroup);
};

const overrides = JSON.parse(readFileSync(OVERRIDES, "utf8")) as Record<string, Override>;
const sites = (await Promise.all(SUBGROUPS.map(fetchPage))).flat();
const additions = JSON.parse(readFileSync(ADDITIONS, "utf8")) as Addition[];
const ledger = parsePermanentBans(readFileSync(LEDGER, "utf8"));
const output = renderDirectory(sites, SUBGROUPS, overrides, additions, ledger);
const unsorted = [...new Set(sites.map((site) => site.topic))].filter((topic) => !TOPICS[topic]);
const unknown = Object.keys(overrides).filter((name) => !sites.some((site) => site.name === name));
const listedTwice = additions.filter((addition) => sites.some((site) => site.name === addition.name)).map((addition) => addition.name);
const summary = `${sites.length} sites; unsorted topics: ${unsorted.join(", ") || "none"}; overrides with no site: ${unknown.join(", ") || "none"}; additions stealth.pm now lists: ${listedTwice.join(", ") || "none"}`;

if (CHECK) {
    const current = readFileSync(OUTPUT, "utf8");
    if (current !== output) {
        console.error(`${OUTPUT} is out of date (${summary}). Run pnpm resources.`);
        process.exit(1);
    }
    console.log(`${OUTPUT} is current (${summary})`);
} else {
    writeFileSync(OUTPUT, output);
    console.log(`Wrote ${OUTPUT}: ${summary}`);
}
