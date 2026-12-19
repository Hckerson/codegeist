import "@/lib/mocks/preview-bridge";
import "@/styles/globals.css";
import { preloadFeatures } from "motion/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "@/app";
import { QueryProvider } from "@/components/providers/query-provider";

preloadFeatures();

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root mount element");

createRoot(root).render(
    <StrictMode>
        <QueryProvider>
            <App />
        </QueryProvider>
    </StrictMode>,
);
