import { pgTable, serial, text, integer, doublePrecision, jsonb, timestamp } from 'drizzle-orm/pg-core';

// Physics Categories Table
export const categories = pgTable('categories', {
  id: text('id').primaryKey(),
  name: jsonb('name').notNull(), // Localized JSON { en, bn, es, zh }
  description: jsonb('description'),
  createdAt: timestamp('created_at').defaultNow(),
});

// Physics Formula Topics Table
export const formulaTopics = pgTable('formula_topics', {
  id: text('id').primaryKey(),
  categoryId: text('category_id').references(() => categories.id).notNull(),
  title: jsonb('title').notNull(),
  formulaTex: text('formula_tex').notNull(),
  definition: jsonb('definition').notNull(),
  simpleExplanation: jsonb('simple_explanation').notNull(),
  realLifeMeaning: jsonb('real_life_meaning').notNull(),
  simulationType: text('simulation_type').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Variables Table
export const variables = pgTable('variables', {
  id: serial('id').primaryKey(),
  topicId: text('topic_id').references(() => formulaTopics.id).notNull(),
  symbol: text('symbol').notNull(),
  name: jsonb('name').notNull(),
  unit: text('unit').notNull(),
  description: jsonb('description').notNull(),
  defaultValue: doublePrecision('default_value').notNull(),
  minValue: doublePrecision('min_value'),
  maxValue: doublePrecision('max_value'),
  stepValue: doublePrecision('step_value'),
});

// Worked Examples Table
export const workedExamples = pgTable('worked_examples', {
  id: serial('id').primaryKey(),
  topicId: text('topic_id').references(() => formulaTopics.id).notNull(),
  title: jsonb('title').notNull(),
  question: jsonb('question').notNull(),
  given: jsonb('given').notNull(),
  steps: jsonb('steps').notNull(),
  answer: text('answer').notNull(),
  unit: text('unit').notNull(),
});

// Practice Questions Table
export const practiceQuestions = pgTable('practice_questions', {
  id: serial('id').primaryKey(),
  topicId: text('topic_id').references(() => formulaTopics.id).notNull(),
  question: jsonb('question').notNull(),
  options: jsonb('options').notNull(),
  correctIndex: integer('correct_index').notNull(),
  solution: jsonb('solution').notNull(),
  hint: jsonb('hint'),
});

// Multilingual Dictionary Table
export const translations = pgTable('translations', {
  key: text('key').primaryKey(),
  en: text('en').notNull(),
  bn: text('bn').notNull(),
  es: text('es').notNull(),
  zh: text('zh').notNull(),
});
