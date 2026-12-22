import { useEffect } from "react";
import { whenIdle } from "@/lib/utils/when-idle";

export const useWhenIdle = (task: () => void) => {
    useEffect(() => whenIdle(task), [task]);
};
