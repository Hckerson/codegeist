import { createContext } from "react";
import type { SkeletonAnimation } from "@/lib/types";

export const SkeletonContext = createContext<{
    animation: SkeletonAnimation;
} | null>(null);
