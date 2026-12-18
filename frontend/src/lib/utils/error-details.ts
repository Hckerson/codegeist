import { COMMON_COPY } from "@/lib/constants";

export type ErrorDetails = { code: string | null; message: string };

export const errorDetails = (error: unknown): ErrorDetails => {
    const code =
        error && typeof error === "object" && "code" in error
            ? error.code
            : null;
    return {
        code: typeof code === "string" ? code : null,
        message: error instanceof Error ? error.message : COMMON_COPY.error,
    };
};
