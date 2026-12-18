import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { hostOf, parsePermanentBans } from "../resource-directory/ledger.ts";

const LEDGER_PATH = "docs/source-ledger.md";
const SOURCES_PATH = "docs/component-sources.md";
const hasLedger = existsSync(LEDGER_PATH);
const bans = hasLedger
    ? parsePermanentBans(readFileSync(LEDGER_PATH, "utf8"))
    : { names: new Set<string>(), hosts: new Set<string>(), namespaces: new Set<string>() };

const isBanned = (source: string) => {
    const value = source.trim().toLowerCase();
    return (
        bans.namespaces.has(value) ||
        bans.names.has(value) ||
        bans.hosts.has(hostOf(value))
    );
};

const filesUnder = (dir: string): string[] =>
    existsSync(dir)
        ? readdirSync(dir).flatMap((entry) => {
              const path = join(dir, entry);
              return statSync(path).isDirectory() ? filesUnder(path) : [path];
          })
        : [];

const recordedSources = () =>
    existsSync(SOURCES_PATH)
        ? readFileSync(SOURCES_PATH, "utf8")
              .split("\n")
              .filter(
                  (line) =>
                      line.startsWith("| ") &&
                      !line.startsWith("| File") &&
                      !line.startsWith("| ---"),
              )
              .map((line) => ({
                  file: line.split("|")[1]?.trim() ?? "",
                  source: line.split("|")[2]?.trim() ?? "",
              }))
        : [];

describe.skipIf(!hasLedger)("the source ledger guards what lands", () => {
    it("configures no banned registry in frontend/components.json", () => {
        const { registries = {} } = JSON.parse(
            readFileSync("frontend/components.json", "utf8"),
        ) as {
            registries?: Record<string, string | { url: string }>;
        };
        const banned = Object.entries(registries).filter(
            ([namespace, target]) =>
                [
                    namespace,
                    typeof target === "string" ? target : target.url,
                ].some(isBanned),
        );
        expect(banned.map(([namespace]) => namespace)).toEqual([]);
    });

    it("records no component as landed from a banned source", () => {
        const banned = recordedSources().filter(({ source }) =>
            source.split(/[\s,]+/).some(isBanned),
        );
        expect(banned).toEqual([]);
    });

    it("leaves no banned registry address in component code", () => {
        const hits = filesUnder("frontend/src/components").filter((file) =>
            [
                ...readFileSync(file, "utf8").matchAll(
                    /https?:\/\/[^\s"'`)]+/g,
                ),
            ].some(([url]) => bans.hosts.has(hostOf(url))),
        );
        expect(hits).toEqual([]);
    });
});
