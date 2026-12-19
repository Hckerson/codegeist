export const initialsOf = (displayName: string) => {
    const words = displayName.trim().split(/\s+/).filter(Boolean);
    const first = words.at(0)?.at(0) ?? "";
    const last = words.length > 1 ? (words.at(-1)?.at(0) ?? "") : "";
    return `${first}${last}`.toUpperCase();
};
