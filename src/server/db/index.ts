import { Pool } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';

import { getConnectionString } from './connectionString';
import * as schema from './schema';

const cache: { instance?: ReturnType<typeof createDb> } = {};

function createDb() {
    const pool = new Pool({
        connectionString: getConnectionString(),
    });

    return drizzle(pool, { schema });
}

export const db = {
    get instance() {
        cache.instance ??= createDb();

        return cache.instance;
    },
};
