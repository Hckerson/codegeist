type AdfNode = {
    type?: unknown;
    text?: unknown;
    content?: unknown;
};

const BLOCK_TYPES: ReadonlySet<string> = new Set([
    "paragraph",
    "heading",
    "listItem",
    "blockquote",
    "codeBlock",
    "tableRow",
]);

const isNode = (value: unknown): value is AdfNode =>
    typeof value === "object" && value !== null;

const walk = (node: unknown, out: string[]): void => {
    if (typeof node === "string") {
        out.push(node);
        return;
    }
    if (!isNode(node)) {
        return;
    }
    if (typeof node.text === "string") {
        out.push(node.text);
    }
    if (Array.isArray(node.content)) {
        for (const child of node.content) {
            walk(child, out);
        }
    }
    if (typeof node.type === "string" && BLOCK_TYPES.has(node.type)) {
        out.push("\n");
    }
};

export const adfToText = (document: unknown): string => {
    const out: string[] = [];
    walk(document, out);
    return out
        .join("")
        .replace(/[ \t]+\n/g, "\n")
        .replace(/\n{2,}/g, "\n")
        .trim();
};
