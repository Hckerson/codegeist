import { useSyncExternalStore } from "react";

const noop = () => () => {};

export function useLocale(locale?: string) {
    const detected = useSyncExternalStore(
        noop,
        () => Intl.NumberFormat().resolvedOptions().locale,
        () => "en-US",
    );
    return locale ?? detected;
}
