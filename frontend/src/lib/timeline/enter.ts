import { ease } from "@/lib/motion";
import type { ActivityEnter } from "@/lib/types";

export const timelineEnter = (reduce: boolean): ActivityEnter =>
    reduce
        ? {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { duration: 0.2 },
          }
        : {
              initial: { height: 0, opacity: 0, overflow: "hidden" },
              animate: {
                  height: "auto",
                  opacity: 1,
                  transitionEnd: { overflow: "visible" },
              },
              transition: {
                  height: { duration: 0.34, ease: ease.out },
                  opacity: { duration: 0.24, delay: 0.06, ease: ease.out },
              },
          };

export const timelineExit = {
    opacity: 0,
    height: 0,
    overflow: "hidden",
    transition: { duration: 0.18 },
} as const;
