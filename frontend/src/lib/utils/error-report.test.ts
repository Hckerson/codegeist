import { describe, expect, it } from "vitest";
import { errorReport } from "@/lib/utils/error-report";

describe("errorReport", () => {
    it("keeps only the filled rows and formats the time in UTC", () => {
        const { rows, report, hasDetails } = errorReport({
            code: "E_TIMEOUT",
            status: 504,
            occurredAt: Date.UTC(2026, 0, 2, 3, 4, 5),
        });
        expect(rows).toEqual([
            ["Code", "E_TIMEOUT"],
            ["Status", "504"],
            ["Time", "2026-01-02 03:04:05 UTC"],
        ]);
        expect(report).toBe(
            "Code: E_TIMEOUT\nStatus: 504\nTime: 2026-01-02 03:04:05 UTC",
        );
        expect(hasDetails).toBe(true);
    });

    it("appends details after a blank line", () => {
        expect(errorReport({ code: "X", details: "stack" }).report).toBe(
            "Code: X\n\nstack",
        );
    });

    it("reports no details when nothing is given", () => {
        expect(errorReport({})).toEqual({
            rows: [],
            report: "",
            hasDetails: false,
        });
    });
});
