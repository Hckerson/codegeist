import { createContext } from "react";
import type { TabsSize, TabsVariant } from "@/lib/types";

export const TabsContext = createContext<{
    variant: TabsVariant;
    size: TabsSize;
}>({ variant: "underline", size: "md" });
