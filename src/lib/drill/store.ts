import { kvs, WhereConditions } from "@forge/kvs";
import { z } from "zod";
import { drillScoreSchema } from "../../../shared/drill";
import { DRILL_KEY_PREFIX } from "../constants";

export const drillRecordSchema = z.object({
    drillKey: z.string(),
    originalKey: z.string(),
    runId: z.string(),
    startedAt: z.iso.datetime({ offset: true }),
    score: drillScoreSchema.optional(),
    progress: z
        .object({
            stepCount: z.number().int().positive(),
            ticketsArrived: z.number().int().nonnegative(),
        })
        .optional(),
});

export type DrillRecord = z.infer<typeof drillRecordSchema>;

const recordKey = (drillKey: string): string =>
    `${DRILL_KEY_PREFIX}${drillKey}`;

export const getDrillRecord = async (
    drillKey: string,
): Promise<DrillRecord | null> => {
    const parsed = drillRecordSchema.safeParse(
        await kvs.get(recordKey(drillKey)),
    );
    return parsed.success ? parsed.data : null;
};

export const saveDrillRecord = (record: DrillRecord): Promise<void> =>
    kvs.set(recordKey(record.drillKey), record);

export const listDrillRecords = async (): Promise<DrillRecord[]> => {
    const records: DrillRecord[] = [];
    let cursor: string | undefined;
    do {
        const query = kvs
            .query()
            .where("key", WhereConditions.beginsWith(DRILL_KEY_PREFIX));
        const page = await (cursor ? query.cursor(cursor) : query).getMany();
        for (const { value } of page.results) {
            const parsed = drillRecordSchema.safeParse(value);
            if (parsed.success) {
                records.push(parsed.data);
            }
        }
        cursor = page.nextCursor;
    } while (cursor);
    return records;
};
