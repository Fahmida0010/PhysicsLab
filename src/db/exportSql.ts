export const POSTGRES_SCHEMA_SQL = `-- PostgreSQL Database Schema for Physics Lab & Formula Studio
-- Scalable database architecture for multi-language Physics formulas, 3D simulations, worked examples, and practice quizzes.

CREATE TABLE IF NOT EXISTS categories (
  id VARCHAR(64) PRIMARY KEY,
  name JSONB NOT NULL,
  description JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS formula_topics (
  id VARCHAR(64) PRIMARY KEY,
  category_id VARCHAR(64) NOT NULL REFERENCES categories(id),
  title JSONB NOT NULL,
  formula_tex TEXT NOT NULL,
  definition JSONB NOT NULL,
  simple_explanation JSONB NOT NULL,
  real_life_meaning JSONB NOT NULL,
  simulation_type VARCHAR(64) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS variables (
  id SERIAL PRIMARY KEY,
  topic_id VARCHAR(64) NOT NULL REFERENCES formula_topics(id) ON DELETE CASCADE,
  symbol VARCHAR(16) NOT NULL,
  name JSONB NOT NULL,
  unit VARCHAR(32) NOT NULL,
  description JSONB NOT NULL,
  default_value DOUBLE PRECISION NOT NULL,
  min_value DOUBLE PRECISION,
  max_value DOUBLE PRECISION,
  step_value DOUBLE PRECISION
);

CREATE TABLE IF NOT EXISTS worked_examples (
  id SERIAL PRIMARY KEY,
  topic_id VARCHAR(64) NOT NULL REFERENCES formula_topics(id) ON DELETE CASCADE,
  title JSONB NOT NULL,
  question JSONB NOT NULL,
  given JSONB NOT NULL,
  steps JSONB NOT NULL,
  answer TEXT NOT NULL,
  unit VARCHAR(32) NOT NULL
);

CREATE TABLE IF NOT EXISTS practice_questions (
  id SERIAL PRIMARY KEY,
  topic_id VARCHAR(64) NOT NULL REFERENCES formula_topics(id) ON DELETE CASCADE,
  question JSONB NOT NULL,
  options JSONB NOT NULL,
  correct_index INT NOT NULL,
  solution JSONB NOT NULL,
  hint JSONB
);

CREATE TABLE IF NOT EXISTS translations (
  key VARCHAR(128) PRIMARY KEY,
  en TEXT NOT NULL,
  bn TEXT NOT NULL,
  es TEXT NOT NULL,
  zh TEXT NOT NULL
);

-- Index for fast topic lookups by category
CREATE INDEX IF NOT EXISTS idx_formula_category ON formula_topics(category_id);
CREATE INDEX IF NOT EXISTS idx_variables_topic ON variables(topic_id);
`;
