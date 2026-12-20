const XML_ESCAPES: Readonly<Record<string, string>> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
};

export const escapeXml = (text: string): string =>
    text.replace(/[&<>"']/g, (char) => XML_ESCAPES[char] ?? char);

export const paragraph = (text: string): string => `<p>${escapeXml(text)}</p>`;

export const heading = (text: string): string => `<h2>${escapeXml(text)}</h2>`;

export const bulletList = (items: readonly string[]): string =>
    `<ul>${items.map((item) => `<li>${escapeXml(item)}</li>`).join("")}</ul>`;

export const textToStorage = (body: string): string =>
    body
        .replace(/\r\n?/g, "\n")
        .split(/\n{2,}/)
        .map((block) => block.trim())
        .filter(Boolean)
        .map((block) => {
            const lines = block.split("\n").map((line) => line.trim());
            const bullets = lines.filter((line) => /^[-*] /.test(line));
            return bullets.length === lines.length
                ? bulletList(bullets.map((line) => line.slice(2)))
                : paragraph(lines.join(" "));
        })
        .join("");
