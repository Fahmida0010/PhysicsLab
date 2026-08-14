export type Language = 'en' | 'bn' | 'es' | 'zh';

export type Category = 
  | 'mechanics' 
  | 'thermodynamics' 
  | 'fluids'
  | 'wave_optics'
  | 'waves_optics' 
  | 'electromagnetism' 
  | 'modern';

export interface LocalizedString {
  en: string;
  bn: string;
  es: string;
  zh: string;
}

export interface PhysicsVariable {
  symbol: string;
  name: LocalizedString;
  unit: string;
  description: LocalizedString;
  defaultVal: number;
  min?: number;
  max?: number;
  step?: number;
}

export interface DerivedFormula {
  targetSymbol: string;
  formulaTex: string;
  calculate: (inputs: Record<string, number>) => number;
  substitutionSteps: (inputs: Record<string, number>, result: number) => LocalizedString[];
}

export interface WorkedExample {
  id: string;
  title: LocalizedString;
  question: LocalizedString;
  given: Record<string, number>;
  steps: LocalizedString[];
  answer: string;
  unit: string;
}

export interface PracticeQuestion {
  id: string;
  question: LocalizedString;
  options: LocalizedString[];
  correctIndex: number;
  solution: LocalizedString;
  hint?: LocalizedString;
}

export type SimulationType = 
  | 'newton_motion' 
  | 'archimedes_buoyancy' 
  | 'projectile_3d' 
  | 'ohms_circuit' 
  | 'kinetic_potential' 
  | 'gravity_orbit' 
  | 'snells_optics' 
  | 'wave_equation'
  | 'ideal_gas'
  | 'thermo_first_law'
  | 'carnot_engine'
  | 'bernoulli_flow'
  | 'continuity_fluid'
  | 'young_double_slit'
  | 'thin_lens'
  | 'coulomb_charges'
  | 'faraday_induction'
  | 'lorentz_force'
  | 'simple_harmonic';

export interface GraphPoint {
  x: number;
  y: number;
  label?: string;
  secondaryY?: number;
}

export interface GraphConfig {
  title: LocalizedString;
  xAxisLabel: LocalizedString;
  xAxisUnit: string;
  yAxisLabel: LocalizedString;
  yAxisUnit: string;
  secondaryYAxisLabel?: LocalizedString;
  secondaryYAxisUnit?: string;
  generatePoints: (params: Record<string, number>) => GraphPoint[];
}

export type DifficultyLevel = 'basic' | 'intermediate' | 'advanced';

export interface FormulaTopic {
  id: string;
  categoryId: Category;
  difficulty: DifficultyLevel;
  tags: string[];
  title: LocalizedString;
  formulaTex: string;
  definition: LocalizedString;
  simpleExplanation: LocalizedString;
  realLifeMeaning: LocalizedString;
  realLifeAnimationSteps: {
    frameTitle: LocalizedString;
    description: LocalizedString;
    visualType: string;
  }[];
  variables: PhysicsVariable[];
  derivedFormulas: DerivedFormula[];
  workedExamples: WorkedExample[];
  practiceQuestions: PracticeQuestion[];
  simulationType: SimulationType;
  graphConfig: GraphConfig;
  relatedIds: string[];
}
