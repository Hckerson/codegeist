export interface LedgerBans {
    names: Set<string>;
    hosts: Set<string>;
    namespaces: Set<string>;
}

const SHARED_HOSTS = new Set([
    "github.com",
    "gitlab.com",
    "bitbucket.org",
    "codeberg.org",
    "npmjs.com",
    "gist.github.com",
    "raw.githubusercontent.com",
]);

const host = (url: string) => {
    try {
        const parsed = new URL(url);
        const name = parsed.host.replace(/^www\./, "").toLowerCase();
        if (!SHARED_HOSTS.has(name)) return name;
        const owner = parsed.pathname.split("/").filter(Boolean).slice(0, 2).join("/").toLowerCase();
        return owner ? `${name}/${owner}` : name;
    } catch {
        return "";
    }
};

export const parsePermanentBans = (markdown: string): LedgerBans => {
    const names = new Set<string>();
    const hosts = new Set<string>();
    const namespaces = new Set<string>();
    const section = markdown.split("## Permanent ban")[1] ?? "";
    for (const line of section.split("\n")) {
        if (!line.startsWith("| ") || line.startsWith("| Source") || line.startsWith("| ---")) continue;
        const source = line.split("|")[1] ?? "";
        const name = source.split(" (")[0]?.trim().toLowerCase();
        if (name) names.add(name);
        for (const [, namespace] of source.matchAll(/`(@[a-z0-9-]+)`/gi)) {
            if (namespace) namespaces.add(namespace.toLowerCase());
        }
        for (const [, url] of source.matchAll(/\]\((https?:\/\/[^)]+)\)/g)) {
            const linked = host(url ?? "");
            if (linked) hosts.add(linked);
        }
    }
    return { names, hosts, namespaces };
};

export const hostOf = host;

export const isInLedger = (bans: LedgerBans, name: string, url: string) =>
    bans.names.has(name.trim().toLowerCase()) || bans.hosts.has(host(url));
