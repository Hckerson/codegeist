import { fileURLToPath } from "node:url";
import { configDefaults, defineConfig } from "vitest/config";

const frontendSrc = fileURLToPath(new URL("./frontend/src", import.meta.url));
const shared = fileURLToPath(new URL("./shared", import.meta.url));

export default defineConfig({
    resolve: {
        tsconfigPaths: true,
        alias: {
            "@": frontendSrc,
            "@shared": shared,
        },
    },
    test: {
        testTimeout: 30_000,
        exclude: [...configDefaults.exclude, ".claude/**", ".agents/**"],
    },
});
