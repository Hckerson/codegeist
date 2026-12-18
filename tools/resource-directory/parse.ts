export interface Site {
    description: string;
    host: string;
    name: string;
    subgroup: string;
    topic: string;
    url: string;
}

const LD_JSON =
    /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g;

const isEntry = (value: Record<string, unknown>) =>
    typeof value["url"] === "string" &&
    typeof value["name"] === "string" &&
    typeof value["description"] === "string" &&
    typeof value["applicationCategory"] === "string";

const collect = (value: unknown, found: Record<string, unknown>[]) => {
    if (Array.isArray(value)) {
        for (const item of value) collect(item, found);
        return;
    }
    if (!value || typeof value !== "object") return;
    const record = value as Record<string, unknown>;
    if (isEntry(record)) found.push(record);
    for (const child of Object.values(record)) collect(child, found);
};

export const hostOf = (url: string) =>
    new URL(url).hostname.replace(/^www\./, "");

export const parseSites = (html: string, subgroup: string): Site[] => {
    const found: Record<string, unknown>[] = [];
    for (const [, block] of html.matchAll(LD_JSON)) {
        if (!block) continue;
        try {
            collect(JSON.parse(block), found);
        } catch {
            continue;
        }
    }
    const seen = new Set<string>();
    return found
        .map((entry) => ({
            description: String(entry["description"]),
            host: hostOf(String(entry["url"])),
            name: String(entry["name"]),
            subgroup,
            topic: String(entry["applicationCategory"]),
            url: String(entry["url"]),
        }))
        .filter((site) => {
            if (site.host === "stealth.pm" || seen.has(site.url)) return false;
            seen.add(site.url);
            return true;
        });
};
