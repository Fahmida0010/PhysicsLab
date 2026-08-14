import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { PHYSICS_TOPICS, CATEGORIES_LIST } from './src/data/physicsData.ts';
import { POSTGRES_SCHEMA_SQL } from './src/db/exportSql.ts';
import { initDatabase, pool } from './src/db/index.ts';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Neon PostgreSQL Database
  initDatabase().catch((e) => console.error('Database init error:', e));

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Database Connection Health Check
  app.get('/api/db-status', async (req, res) => {
    try {
      const dbRes = await pool.query('SELECT NOW() as now, current_database() as db_name, version()');
      res.json({
        connected: true,
        database: dbRes.rows[0].db_name,
        timestamp: dbRes.rows[0].now,
        version: dbRes.rows[0].version,
        host: 'ep-still-poetry-az58mp7l-pooler.c-3.ap-southeast-1.aws.neon.tech',
      });
    } catch (error: any) {
      res.status(500).json({
        connected: false,
        error: error.message || 'Failed to connect to Neon PostgreSQL database',
      });
    }
  });

  // Get all physics categories and topics
  app.get('/api/topics', (req, res) => {
    res.json({
      categories: CATEGORIES_LIST,
      topics: PHYSICS_TOPICS.map((t) => ({
        id: t.id,
        categoryId: t.categoryId,
        title: t.title,
        formulaTex: t.formulaTex,
        simulationType: t.simulationType,
      })),
    });
  });

  // Get specific formula topic by ID
  app.get('/api/formulas/:id', (req, res) => {
    const topic = PHYSICS_TOPICS.find((t) => t.id === req.params.id);
    if (!topic) {
      return res.status(404).json({ error: 'Physics formula topic not found' });
    }
    res.json(topic);
  });

  // Execute step-by-step calculation API
  app.post('/api/calculate', (req, res) => {
    const { topicId, targetSymbol, params } = req.body;
    const topic = PHYSICS_TOPICS.find((t) => t.id === topicId);
    if (!topic) {
      return res.status(400).json({ error: 'Invalid topicId' });
    }

    const derived = topic.derivedFormulas.find((d) => d.targetSymbol === targetSymbol);
    if (!derived) {
      return res.status(400).json({ error: 'Target variable not derived for this formula' });
    }

    const result = derived.calculate(params || {});
    const steps = derived.substitutionSteps(params || {}, result);

    res.json({
      targetSymbol,
      result,
      steps,
    });
  });

  // Download raw PostgreSQL schema SQL DDL
  app.get('/api/schema', (req, res) => {
    res.setHeader('Content-Type', 'text/plain');
    res.setHeader('Content-Disposition', 'attachment; filename="physics_lab_schema.sql"');
    res.send(POSTGRES_SCHEMA_SQL);
  });

  // Vite middleware for development vs production static serving
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Physics Lab Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
