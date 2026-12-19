const WIDTHS = [72, 56, 84, 64, 48, 78, 60, 90, 52, 68];

export const cssLength = (v: string | number | undefined) =>
    typeof v === "number" ? `${v}px` : v;

export const pickWidth = (i: number) => WIDTHS[i % WIDTHS.length] ?? 0;
