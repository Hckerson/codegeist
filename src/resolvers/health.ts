import type { ActionOutput } from "../../shared/actions";

export const getHealth = (): ActionOutput<"health"> => ({
    status: "ok",
    runtime: "forge",
});
