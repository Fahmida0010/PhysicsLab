import { drizzle } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import * as schema from './schema.ts';
import { POSTGRES_SCHEMA_SQL } from './exportSql.ts';
import { CATEGORIES_LIST, PHYSICS_TOPICS } from '../data/physicsData.ts';

const connectionString =
  process.env.DATABASE_URL ||
  'postgresql://neondb_owner:npg_g8arzAu6XbYN@ep-still-poetry-az58mp7l-pooler.c-3.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require';

export const pool = new pg.Pool({
  connectionString,
  ssl: { rejectUnauthorized: false },
  max: 10,
  idleTimeoutMillis: 30000,
});

export const db = drizzle(pool, { schema });

export async function initDatabase() {
  try {
    console.log('Connecting to Neon PostgreSQL database...');
    // Create schema tables if not existing
    await pool.query(POSTGRES_SCHEMA_SQL);
    console.log('Neon PostgreSQL database schema initialized successfully.');

    // Check if categories need seeding
    const resCat = await pool.query('SELECT COUNT(*) FROM categories');
    const catCount = parseInt(resCat.rows[0].count, 10);

    if (catCount === 0) {
      console.log('Seeding initial categories into Neon PostgreSQL...');
      for (const cat of CATEGORIES_LIST) {
        await pool.query(
          'INSERT INTO categories (id, name, description) VALUES ($1, $2, $3) ON CONFLICT (id) DO NOTHING',
          [cat.id, JSON.stringify(cat.name), JSON.stringify({ en: cat.id })]
        );
      }
    }

    // Check if topics need seeding
    const resTop = await pool.query('SELECT COUNT(*) FROM formula_topics');
    const topCount = parseInt(resTop.rows[0].count, 10);

    if (topCount === 0) {
      console.log('Seeding initial physics topics into Neon PostgreSQL...');
      for (const t of PHYSICS_TOPICS) {
        await pool.query(
          `INSERT INTO formula_topics 
           (id, category_id, title, formula_tex, definition, simple_explanation, real_life_meaning, simulation_type)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
           ON CONFLICT (id) DO NOTHING`,
          [
            t.id,
            t.categoryId,
            JSON.stringify(t.title),
            t.formulaTex,
            JSON.stringify(t.definition),
            JSON.stringify(t.simpleExplanation),
            JSON.stringify(t.realLifeMeaning),
            t.simulationType,
          ]
        );

        // Seed variables
        for (const v of t.variables) {
          await pool.query(
            `INSERT INTO variables
             (topic_id, symbol, name, unit, description, default_value, min_value, max_value, step_value)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
            [
              t.id,
              v.symbol,
              JSON.stringify(v.name),
              v.unit,
              JSON.stringify(v.description),
              v.defaultVal,
              v.min ?? 0,
              v.max ?? 100,
              v.step ?? 1,
            ]
          );
        }
      }
      console.log('Seeding completed successfully.');
    }
  } catch (err) {
    console.error('Error initializing Neon PostgreSQL database:', err);
  }
}
