import { fileURLToPath } from "node:url";
import { configDefaults, defineConfig } from "vitest/config";

const frontendSrc = fileURLToPath(new URL("./frontend/src", import.meta.url));
const HOOK_TESTS = "frontend/src/lib/hooks/**/*.test.ts";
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
        projects: [
            {
                extends: true,
                test: {
                    name: "node",
                    environment: "node",
                    exclude: [
                        ...configDefaults.exclude,
                        ".claude/**",
                        ".agents/**",
                        HOOK_TESTS,
                    ],
                },
            },
            {
                extends: true,
                test: {
                    name: "hooks",
                    environment: "jsdom",
                    include: [HOOK_TESTS],
                    setupFiles: ["frontend/src/lib/hooks/test-setup.ts"],
                },
            },
        ],
    },
});
