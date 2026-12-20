const firstGrapheme = (word: string) => Array.from(word)[0] ?? "";

export function initials(name: string) {
    const words = name
        .trim()
        .split(/[\s._]+/)
        .filter(Boolean);
    const first = words[0] ?? "";
    const last = words[words.length - 1] ?? "";
    return (
        words.length > 1
            ? firstGrapheme(first) + firstGrapheme(last)
            : firstGrapheme(first)
    ).toUpperCase();
}
