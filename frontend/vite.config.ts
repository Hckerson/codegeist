import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const srcDir = fileURLToPath(new URL("./src", import.meta.url));
const sharedDir = fileURLToPath(new URL("../shared", import.meta.url));

const vendorGroup = (name: string, packages: string[], priority: number) => ({
    name,
    test: new RegExp(`node_modules[\\\\/](${packages.join("|")})[\\\\/]`),
    priority,
});

export default defineConfig({
    base: "./",
    plugins: [react(), tailwindcss()],
    build: {
        rolldownOptions: {
            output: {
                codeSplitting: {
                    groups: [
                        vendorGroup(
                            "react",
                            ["react", "react-dom", "scheduler"],
                            40,
                        ),
                        vendorGroup(
                            "motion",
                            [
                                "motion",
                                "motion-dom",
                                "motion-utils",
                                "framer-motion",
                            ],
                            30,
                        ),
                        vendorGroup("zod", ["zod"], 30),
                        vendorGroup(
                            "base-ui",
                            ["@base-ui/react", "@base-ui/utils"],
                            30,
                        ),
                    ],
                },
            },
        },
    },
    resolve: {
        alias: {
            "@": srcDir,
            "@shared": sharedDir,
        },
    },
});
