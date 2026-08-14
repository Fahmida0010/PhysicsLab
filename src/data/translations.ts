import { Language, LocalizedString } from '../types/physics';

export const UI_TRANSLATIONS: Record<string, LocalizedString> = {
  appTitle: {
    en: 'Physics Lab & Formula Studio',
    bn: 'পদার্থবিজ্ঞান ল্যাব ও ফর্মুলা স্টুডিও',
    es: 'Laboratorio de Física y Estudio de Fórmulas',
    zh: '物理实验室与公式工作室',
  },
  appSubtitle: {
    en: 'Interactive 3D Simulations, Diagrams, Step-by-Step Calculators & Graphs',
    bn: 'ইন্টারেক্টিভ ৩ডি সিমুলেশন, ডায়াগ্রাম, হিসাবক ও গ্রাফ',
    es: 'Simulaciones 3D Interactivas, Diagramas, Calculadoras y Gráficos',
    zh: '交互式 3D 模拟、图解、逐步计算器与图表',
  },
  searchPlaceholder: {
    en: 'Search physics formulas (e.g. Newton, Buoyancy, Ohm, Energy)...',
    bn: 'পদার্থবিজ্ঞানের সূত্র খুঁজুন (যেমন নিউটন, প্লবতা, ওহম)...',
    es: 'Buscar fórmulas de física (ej. Newton, Empuje, Ohm)...',
    zh: '搜索物理公式（如 牛顿、浮力、欧姆、能量）...',
  },
  allCategories: {
    en: 'All Topics',
    bn: 'সব বিষয়',
    es: 'Todos los Temas',
    zh: '所有主题',
  },
  allDifficulties: {
    en: 'All Difficulties',
    bn: 'সব মাত্রা',
    es: 'Todas las Dificultades',
    zh: '所有难度',
  },
  difficultyLabel: {
    en: 'Difficulty Level',
    bn: 'কঠিনতার মাত্রা',
    es: 'Nivel de Dificultad',
    zh: '难度级别',
  },
  basic: {
    en: 'Basic',
    bn: 'প্রাথমিক',
    es: 'Básico',
    zh: '基础',
  },
  intermediate: {
    en: 'Intermediate',
    bn: 'মাধ্যমিক',
    es: 'Intermedio',
    zh: '中级',
  },
  advanced: {
    en: 'Advanced',
    bn: 'উচ্চতর',
    es: 'Avanzado',
    zh: '高级',
  },
  filterByBranch: {
    en: 'Filter by Branch',
    bn: 'শাখা অনুযায়ী ফিল্টার',
    es: 'Filtrar por Rama',
    zh: '按分支筛选',
  },
  tagsLabel: {
    en: 'Topic Tags',
    bn: 'বিষয় ট্যাগ',
    es: 'Etiquetas',
    zh: '主题标签',
  },
  allTags: {
    en: 'All Tags',
    bn: 'সব ট্যাগ',
    es: 'Todas las Etiquetas',
    zh: '所有标签',
  },
  formulaSection: {
    en: 'Formula & Equation',
    bn: 'সূত্র ও সমীকরণ',
    es: 'Fórmula y Ecuación',
    zh: '公式与方程',
  },
  definitionSection: {
    en: 'Definition & Simple Explanation',
    bn: 'সংজ্ঞা ও সহজ ব্যাখ্যা',
    es: 'Definición y Explicación Sencilla',
    zh: '定义与通俗解释',
  },
  variablesSection: {
    en: 'Variables & Symbol Legend',
    bn: 'চলক ও চিহ্নের ব্যাখ্যা',
    es: 'Variables y Leyenda de Símbolos',
    zh: '变量与符号说明',
  },
  diagramSection: {
    en: 'Visual Physics Vector Diagram',
    bn: 'দৃশ্যমান পদার্থবিজ্ঞান ভেক্টর ডায়াগ্রাম',
    es: 'Diagrama Vectorial Visual de Física',
    zh: '直观物理矢量图解',
  },
  simulationSection: {
    en: 'Interactive 3D Motion Laboratory',
    bn: 'ইন্টারেক্টিভ ৩ডি গতিবিদ্যা ল্যাবরেটরি',
    es: 'Laboratorio de Movimiento 3D Interactivo',
    zh: '交互式 3D 运动实验室',
  },
  animationSection: {
    en: 'What Does This Formula Mean in Real Life?',
    bn: 'বাস্তব জীবনে এই সূত্রের আসল অর্থ কী?',
    es: '¿Qué Significa Esta Fórmula en la Vida Real?',
    zh: '这个公式在现实生活中到底意味着什么？',
  },
  calculatorSection: {
    en: 'Step-by-Step Physics Calculator',
    bn: 'ধাপে ধাপে ফিজিক্স ক্যালকুলেটর',
    es: 'Calculadora de Física Paso a Paso',
    zh: '逐步物理计算器',
  },
  graphSection: {
    en: 'Dynamic Dynamic Graph',
    bn: 'ডায়নামিক ইন্টারঅ্যাক্টিভ গ্রাফ',
    es: 'Gráfico Interactivo Dinámico',
    zh: '动态交互式图表',
  },
  examplesSection: {
    en: 'Worked Examples & Step Breakdown',
    bn: 'সমাধানকৃত উদাহরণ ও ধাপসমূহ',
    es: 'Ejemplos Resueltos Paso a Paso',
    zh: '例题解析与步骤拆解',
  },
  practiceSection: {
    en: 'Practice Quiz & Knowledge Check',
    bn: 'অনুশীলনী প্রশ্ন ও স্ব-মূল্যায়ন',
    es: 'Práctica y Cuestionario de Conocimiento',
    zh: '练习题与知识自测',
  },
  relatedSection: {
    en: 'Related Physics Concepts',
    bn: 'সম্পর্কিত অন্যান্য সূত্রাবলি',
    es: 'Conceptos de Física Relacionados',
    zh: '相关物理概念',
  },
  openSourceBtn: {
    en: 'Open Source Hub',
    bn: 'ওপেন সোর্স হাব',
    es: 'Centro Código Abierto',
    zh: '开源中心',
  },
  selectTargetVar: {
    en: 'Select Variable to Calculate:',
    bn: 'যেটি নির্ণয় করতে চান নির্বাচন করুন:',
    es: 'Seleccionar Variable a Calcular:',
    zh: '选择待计算的目标变量：',
  },
  calculateBtn: {
    en: 'Calculate Step-by-Step',
    bn: 'ধাপে ধাপে সমাধান দেখুন',
    es: 'Calcular Paso a Paso',
    zh: '分布拆解计算',
  },
  substitution: {
    en: 'Substitution & Steps',
    bn: 'মান বসানো ও ধাপসমূহ',
    es: 'Sustitución y Pasos',
    zh: '代入步骤',
  },
  finalAnswer: {
    en: 'Final Result:',
    bn: 'চূড়ান্ত ফলাফল:',
    es: 'Resultado Final:',
    zh: '最终结果：',
  },
  checkAnswer: {
    en: 'Check Answer',
    bn: 'উত্তর যাচাই করুন',
    es: 'Verificar Respuesta',
    zh: '检查答案',
  },
  showHint: {
    en: 'Show Hint',
    bn: 'ইঙ্গিত দেখুন',
    es: 'Mostrar Pista',
    zh: '显示提示',
  },
  correctFeedback: {
    en: 'Correct! Excellent understanding.',
    bn: 'সঠিক হয়েছে! চমৎকার উত্তর।',
    es: '¡Correcto! Excelente comprensión.',
    zh: '回答正确！理解非常透彻。',
  },
  incorrectFeedback: {
    en: 'Not quite right. Try again or check solution.',
    bn: 'উত্তরটি ঠিক হয়নি। আবার চেষ্টা করুন বা সমাধান দেখুন।',
    es: 'Incorrecto. Intenta de nuevo o mira la solución.',
    zh: '不太对哦。再试一次或查看解析。',
  },
  resetSim: {
    en: 'Reset Simulation',
    bn: 'সিমুলেশন রিসেট',
    es: 'Reiniciar Simulación',
    zh: '重置模拟',
  },
  playSim: {
    en: 'Play Motion',
    bn: 'গতি প্লে করুন',
    es: 'Reproducir Movimiento',
    zh: '播放运动',
  },
  pauseSim: {
    en: 'Pause Motion',
    bn: 'পজ করুন',
    es: 'Pausar Movimiento',
    zh: '暂停运动',
  },
  exportSqlTitle: {
    en: 'PostgreSQL Database Schema & Open Source Developer Guide',
    bn: 'পোস্টগ্রেএসকিউএল ডাটাবেস স্কিমা ও ওপেন সোর্স গাইড',
    es: 'Esquema de Base de Datos PostgreSQL y Guía de Código Abierto',
    zh: 'PostgreSQL 数据库 Schema 与开源开发者指南',
  },
};

export function getTranslation(key: string, lang: Language): string {
  if (UI_TRANSLATIONS[key] && UI_TRANSLATIONS[key][lang]) {
    return UI_TRANSLATIONS[key][lang];
  }
  return UI_TRANSLATIONS[key]?.en || key;
}
