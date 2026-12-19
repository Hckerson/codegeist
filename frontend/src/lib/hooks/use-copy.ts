import { useCallback, useEffect, useRef, useState } from "react";
import type { CopyState, CopyValue } from "@/lib/types";

async function writeText(text: string) {
    if (navigator.clipboard?.writeText && window.isSecureContext)
        return navigator.clipboard.writeText(text);
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.cssText =
        "position:fixed;top:0;left:0;opacity:0;pointer-events:none";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    if (!ok) throw new Error("The browser refused the copy command");
}

export function useCopy({
    timeout = 2000,
    onCopied,
    onError,
}: {
    timeout?: number | undefined;
    onCopied?: ((text: string) => void) | undefined;
    onError?: ((error: unknown) => void) | undefined;
} = {}) {
    const [state, setState] = useState<CopyState>("idle");
    const timer = useRef<number>(undefined);
    useEffect(() => () => window.clearTimeout(timer.current), []);

    const copy = useCallback(
        async (value: CopyValue) => {
            window.clearTimeout(timer.current);
            try {
                const text =
                    typeof value === "function" ? await value() : value;
                if (!text) throw new Error("Nothing to copy");
                await writeText(text);
                setState("copied");
                onCopied?.(text);
            } catch (error) {
                setState("failed");
                onError?.(error);
            }
            timer.current = window.setTimeout(() => setState("idle"), timeout);
        },
        [timeout, onCopied, onError],
    );

    return { state, copy };
}
