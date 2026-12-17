import { fileURLToPath } from "node:url";
import { configDefaults, defineConfig } from "vitest/config";

const frontendSrc = fileURLToPath(new URL("./frontend/src", import.meta.url));

export default defineConfig({
    resolve: {
        tsconfigPaths: true,
        alias: {
            "@": frontendSrc,
        },
    },
    test: {
        testTimeout: 30_000,
        exclude: [...configDefaults.exclude, ".claude/**", ".agents/**"],
    },
});
