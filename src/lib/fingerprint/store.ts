import { kvs, WhereConditions } from "@forge/kvs";
import { antibodySchema, type Antibody } from "../../../shared/antibody";
import { ANTIBODY_KEY_PREFIX } from "../constants";

const keyOf = (incidentKey: string): string =>
    `${ANTIBODY_KEY_PREFIX}${incidentKey}`;

export const saveAntibody = (antibody: Antibody): Promise<void> =>
    kvs.set(keyOf(antibody.incidentKey), antibody);

export const getAntibody = async (
    incidentKey: string,
): Promise<Antibody | null> => {
    const parsed = antibodySchema.safeParse(await kvs.get(keyOf(incidentKey)));
    return parsed.success ? parsed.data : null;
};

export const listAntibodies = async (): Promise<Antibody[]> => {
    const antibodies: Antibody[] = [];
    let cursor: string | undefined;
    do {
        const query = kvs
            .query()
            .where("key", WhereConditions.beginsWith(ANTIBODY_KEY_PREFIX));
        const page = await (cursor ? query.cursor(cursor) : query).getMany();
        for (const { value } of page.results) {
            const parsed = antibodySchema.safeParse(value);
            if (parsed.success) {
                antibodies.push(parsed.data);
            }
        }
        cursor = page.nextCursor;
    } while (cursor);
    return antibodies;
};
