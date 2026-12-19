import { PREVIEW_BRIDGE_ERROR } from "@/lib/constants";

const isPreview = import.meta.env.DEV && window.self === window.top;

if (isPreview && !Reflect.has(globalThis, "__bridge")) {
    Reflect.set(globalThis, "__bridge", {
        callBridge: () => Promise.reject(new Error(PREVIEW_BRIDGE_ERROR)),
    });
}
