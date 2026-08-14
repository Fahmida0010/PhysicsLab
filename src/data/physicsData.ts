import { FormulaTopic, LocalizedString } from '../types/physics';
import { ADDITIONAL_PHYSICS_TOPICS } from './additionalPhysicsTopics';

export const CATEGORIES_LIST = [
  {
    id: 'mechanics',
    name: {
      en: 'Classical Mechanics',
      bn: 'ক্লাসিক্যাল বলবিদ্যা',
      es: 'Mecánica Clásica',
      zh: '经典力学',
    },
    icon: 'Activity',
  },
  {
    id: 'thermodynamics',
    name: {
      en: 'Thermodynamics',
      bn: 'তাপগতিবিদ্যা',
      es: 'Termodinámica',
      zh: '热力学',
    },
    icon: 'Flame',
  },
  {
    id: 'fluids',
    name: {
      en: 'Fluid Dynamics',
      bn: 'প্রবাহী বলবিদ্যা',
      es: 'Dinámica de Fluidos',
      zh: '流体力学',
    },
    icon: 'Droplets',
  },
  {
    id: 'wave_optics',
    name: {
      en: 'Wave Optics & Waves',
      bn: 'তরঙ্গ ও আলোকবিজ্ঞান',
      es: 'Óptica Ondulatoria y Ondas',
      zh: '波动与光物理',
    },
    icon: 'Waves',
  },
  {
    id: 'electromagnetism',
    name: {
      en: 'Electromagnetism',
      bn: 'তড়িৎচুম্বকত্ব',
      es: 'Electromagnetismo',
      zh: '电磁学',
    },
    icon: 'Zap',
  },
];

export const PHYSICS_TOPICS: FormulaTopic[] = [
  {
    id: 'newtons_second_law',
    categoryId: 'mechanics',
    difficulty: 'basic',
    tags: ['Classical Mechanics', 'Kinematics', 'Forces', 'Newton', 'Acceleration'],
    title: {
      en: "Newton's Second Law of Motion",
      bn: 'নিউটনীয় দ্বিতীয় গতিসূত্র',
      es: 'Segunda Ley de Newton',
      zh: '牛顿第二运动定律',
    },
    formulaTex: 'F = ma',
    definition: {
      en: 'The acceleration of an object is directly proportional to the net force acting upon it and inversely proportional to its mass.',
      bn: 'কোনো বস্তুর ভরের পরিবর্তনের হার বা ত্বরণ তার ওপর প্রযুক্ত বলের সমানুপাতিক এবং ভরের ব্যস্তানুপাতিক।',
      es: 'La aceleración de un objeto es directamente proporcional a la fuerza neta e inversamente proporcional a su masa.',
      zh: '物体的加速度与作用在物体上的合外力成正比，与物体的质量成反比。',
    },
    simpleExplanation: {
      en: 'Heavy objects require more force to push at the same speed. Pushing harder makes an object speed up faster.',
      bn: 'একই গতিতে ধাক্কা দিতে ভারী বস্তুর বেশি বলের প্রয়োজন হয়। জোরে ধাক্কা দিলে বস্তুটি দ্রুত বেগ বৃদ্ধি পায়।',
      es: 'Un objeto más pesado requiere más fuerza para moverse. Empujar más fuerte hace que acelere más rápido.',
      zh: '推重的东西需要更大的力。用力更大，物体加速越快。',
    },
    realLifeMeaning: {
      en: 'When a sports car accelerates rapidly, its powerful engine applies a huge net force (F) to a lightweight frame (m), creating high acceleration (a).',
      bn: 'একটি রেসিং কার যখন তীব্র বেগে ছোটে, তার শক্তিশালী ইঞ্জিন হালকা গাড়ির ওপর বিশাল বল প্রয়োগ করে উচ্চ ত্বরণ সৃষ্টি করে।',
      es: 'Cuando un auto deportivo acelera rápido, su motor genera una gran fuerza neta sobre un chasis ligero, produciendo alta aceleración.',
      zh: '当跑车快速加速时，其强大的发动机对较轻车身施加巨大的合外力，产生巨大的加速度。',
    },
    realLifeAnimationSteps: [
      {
        frameTitle: {
          en: '1. Pushing a Shopping Cart (Empty vs Full)',
          bn: '১. খালি বনাম পূর্ণ শপিং কার্ট ধাক্কা দেওয়া',
          es: '1. Empujar un carrito (Vacío vs Lleno)',
          zh: '1. 推购物车（空车 vs 满载）',
        },
        description: {
          en: 'An empty cart (small mass) accelerates quickly with a gentle push. A filled cart needs much greater force.',
          bn: 'খালি কার্ট (কম ভর) মৃদু ধাক্কাতেই দ্রুত ত্বরাণ্বিত হয়। পূর্ণ কার্ট ঠেলতে অনেক বেশি বল প্রয়োজন।',
          es: 'Un carrito vacío acelera rápido con un suave empujón. Uno lleno requiere mucha más fuerza.',
          zh: '空购物车（质量小）轻轻一推就快速加速。装满的购物车需要更大的力。',
        },
        visualType: 'cart_push',
      },
      {
        frameTitle: {
          en: '2. Vector Forces in Action',
          bn: '২. ভেক্টর বলের ক্রিয়া',
          es: '2. Fuerzas Vectoriales en Acción',
          zh: '2. 矢量力的作用',
        },
        description: {
          en: 'Friction opposes movement. Net Force = Applied Force - Friction. Resulting acceleration points in Net Force direction.',
          bn: 'ঘর্ষণ গতিকে বাধা দেয়। নিট বল = প্রযুক্ত বল - ঘর্ষণ। ত্বরণের দিক নিট বলের দিকে হয়।',
          es: 'La fricción se opone al movimiento. Fuerza Neta = Aplicada - Fricción.',
          zh: '摩擦力阻碍运动。合力 = 外力 - 摩擦力。加速度方向与合力一致。',
        },
        visualType: 'vector_breakdown',
      },
    ],
    variables: [
      {
        symbol: 'F',
        name: { en: 'Net Force', bn: 'প্রযুক্ত নিট বল', es: 'Fuerza Neta', zh: '合外力' },
        unit: 'N (Newton)',
        description: {
          en: 'Vector sum of all external forces acting on the object',
          bn: 'বস্তুটিতে প্রযুক্ত সমস্ত বাহ্যিক বলের লব্ধি',
          es: 'Suma vectorial de todas las fuerzas externas',
          zh: '作用在物体上的所有外力的矢量和',
        },
        defaultVal: 50,
        min: 0,
        max: 500,
        step: 5,
      },
      {
        symbol: 'm',
        name: { en: 'Mass', bn: 'বস্তুর ভর', es: 'Masa', zh: '质量' },
        unit: 'kg',
        description: {
          en: 'Amount of matter in the object, representing resistance to acceleration',
          bn: 'বস্তুতে পদার্থের পরিমাণ, যা ত্বরণের প্রতি বাধা প্রকাশ করে',
          es: 'Cantidad de materia, representa la inercia',
          zh: '物体包含物质的多少，表示惯性大小',
        },
        defaultVal: 10,
        min: 1,
        max: 100,
        step: 1,
      },
      {
        symbol: 'a',
        name: { en: 'Acceleration', bn: 'ত্বরণ', es: 'Aceleración', zh: '加速度' },
        unit: 'm/s²',
        description: {
          en: 'Rate of change of velocity over time',
          bn: 'সময়ের সাথে বেগের পরিবর্তনের হার',
          es: 'Tasa de cambio de la velocidad con el tiempo',
          zh: '速度随时间变化的变化率',
        },
        defaultVal: 5,
        min: 0,
        max: 50,
        step: 0.5,
      },
    ],
    derivedFormulas: [
      {
        targetSymbol: 'a',
        formulaTex: 'a = \\frac{F}{m}',
        calculate: ({ F, m }) => (m !== 0 ? F / m : 0),
        substitutionSteps: ({ F, m }, res) => [
          {
            en: `Substitute values: a = ${F} N / ${m} kg`,
            bn: `মান বসিয়ে: a = ${F} N / ${m} kg`,
            es: `Sustituir valores: a = ${F} N / ${m} kg`,
            zh: `代入数值: a = ${F} N / ${m} kg`,
          },
          {
            en: `Calculate result: a = ${res.toFixed(2)} m/s²`,
            bn: `ফলাফল নির্ণয়: a = ${res.toFixed(2)} m/s²`,
            es: `Calcular resultado: a = ${res.toFixed(2)} m/s²`,
            zh: `计算结果: a = ${res.toFixed(2)} m/s²`,
          },
        ],
      },
      {
        targetSymbol: 'm',
        formulaTex: 'm = \\frac{F}{a}',
        calculate: ({ F, a }) => (a !== 0 ? F / a : 0),
        substitutionSteps: ({ F, a }, res) => [
          {
            en: `Substitute values: m = ${F} N / ${a} m/s²`,
            bn: `মান বসিয়ে: m = ${F} N / ${a} m/s²`,
            es: `Sustituir valores: m = ${F} N / ${a} m/s²`,
            zh: `代入数值: m = ${F} N / ${a} m/s²`,
          },
          {
            en: `Calculate result: m = ${res.toFixed(2)} kg`,
            bn: `ফলাফল নির্ণয়: m = ${res.toFixed(2)} kg`,
            es: `Calcular resultado: m = ${res.toFixed(2)} kg`,
            zh: `计算结果: m = ${res.toFixed(2)} kg`,
          },
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ex_fma_1',
        title: {
          en: 'Accelerating a Car',
          bn: 'একটি গাড়ির ত্বরণ',
          es: 'Acelerando un Coche',
          zh: '汽车加速',
        },
        question: {
          en: 'A car with a mass of 1200 kg is pushed with a net force of 3600 N. What is the acceleration of the car?',
          bn: '১২০০ কেজি ভরের একটি গাড়ির ওপর ৩৬০০ নিউটন নিট বল প্রয়োগ করা হলে গাড়িটির ত্বরণ কত হবে?',
          es: 'Un auto de 1200 kg se empuja con una fuerza neta de 3600 N. ¿Cuál es su aceleración?',
          zh: '一辆质量为 1200 kg 的汽车受到 3600 N 的合外力作用。汽车的加速度是多少？',
        },
        given: { F: 3600, m: 1200 },
        steps: [
          {
            en: 'Identify formula: a = F / m',
            bn: 'সূত্র চিহ্নিত করুন: a = F / m',
            es: 'Identificar fórmula: a = F / m',
            zh: '确定公式: a = F / m',
          },
          {
            en: 'Plug in parameters: a = 3600 N / 1200 kg',
            bn: 'মান বসান: a = 3600 N / 1200 kg',
            es: 'Sustituir: a = 3600 N / 1200 kg',
            zh: '代入数值: a = 3600 N / 1200 kg',
          },
        ],
        answer: '3.00',
        unit: 'm/s²',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_fma_1',
        question: {
          en: 'If the force applied to an object is doubled while keeping its mass constant, what happens to its acceleration?',
          bn: 'যদি ভরের কোনো পরিবর্তন না করে কোনো বস্তুর ওপর প্রযুক্ত বল দ্বিগুণ করা হয়, তবে তার ত্বরণ কেমন হবে?',
          es: 'Si se duplica la fuerza sobre un objeto manteniendo su masa constante, ¿qué le pasa a su aceleración?',
          zh: '在质量保持不变的情况下，如果作用在物体上的力增加一倍，其加速度会发生什么变化？',
        },
        options: [
          { en: 'It halves', bn: 'অর্ধেক হবে', es: 'Se reduce a la mitad', zh: '减半' },
          { en: 'It stays the same', bn: 'একই থাকবে', es: 'Se mantiene igual', zh: '保持不变' },
          { en: 'It doubles', bn: 'দ্বিগুণ হবে', es: 'Se duplica', zh: '翻倍' },
          { en: 'It quadruples', bn: 'চার গুণ হবে', es: 'Se cuadruplica', zh: '变为四倍' },
        ],
        correctIndex: 2,
        solution: {
          en: 'Since F = ma, acceleration a = F / m. Doubling F directly doubles acceleration.',
          bn: 'যেহেতু F = ma, ত্বরণ a = F / m। সুতরাং বল F দ্বিগুণ হলে ত্বরণ a দ্বিগুণ হয়।',
          es: 'Como F = ma, a = F / m. Duplicar F duplica directamente la aceleración.',
          zh: '因为 F = ma，加速度 a = F / m。直接使 F 翻倍会导致加速度翻倍。',
        },
      },
    ],
    simulationType: 'newton_motion',
    graphConfig: {
      title: {
        en: 'Force vs Acceleration (for varying Mass)',
        bn: 'বল বনাম ত্বরণ (বিভিন্ন ভরে)',
        es: 'Fuerza vs Aceleración',
        zh: '力 vs 加速度（不同质量）',
      },
      xAxisLabel: { en: 'Acceleration', bn: 'ত্বরণ', es: 'Aceleración', zh: '加速度' },
      xAxisUnit: 'm/s²',
      yAxisLabel: { en: 'Force', bn: 'বল', es: 'Fuerza', zh: '力' },
      yAxisUnit: 'N',
      generatePoints: ({ m = 10 }) => {
        const points = [];
        for (let accel = 0; accel <= 20; accel += 2) {
          points.push({ x: accel, y: accel * m });
        }
        return points;
      },
    },
    relatedIds: ['momentum_impulse', 'work_power_energy', 'universal_gravitation'],
  },
  {
    id: 'archimedes_principle',
    categoryId: 'fluids',
    difficulty: 'intermediate',
    tags: ['Fluid Dynamics', 'Buoyancy', 'Density', 'Fluids', 'Hydrostatics'],
    title: {
      en: "Archimedes' Principle of Buoyancy",
      bn: 'আর্কিমিডিসের প্লবতা নীতি',
      es: 'Principio de Arquímedes',
      zh: '阿基米德浮力原理',
    },
    formulaTex: 'F_b = \\rho V g',
    definition: {
      en: 'An object partially or fully submerged in a fluid is buoyed up by a force equal to the weight of the fluid displaced by the object.',
      bn: 'তরল বা গ্যাসে আংশিক বা সম্পূর্ণরূপে নিমজ্জিত কোনো বস্তুর ওপর উর্ধ্বমুখী লব্ধি বল (প্লবতা) বস্তুটি দ্বারা অপসারিত তরলের ওজনের সমান।',
      es: 'Un cuerpo sumergido en un fluido experimenta un empuje vertical hacia arriba igual al peso del fluido desalojado.',
      zh: '浸在流体中的物体受到向上的浮力，其大小等于该物体排开的流体的重力。',
    },
    simpleExplanation: {
      en: 'Water pushes up on submerged objects. If the fluid weight displaced is larger than the object weight, it floats; if less, it sinks.',
      bn: 'পানি ডুবে থাকা বস্তুকে ওপরের দিকে ঠেলে দেয়। অপসারিত পানির ওজন বস্তুর ওজনের চেয়ে বেশি হলে এটি ভেসে থাকে, কম হলে ডুবে যায়।',
      es: 'El agua empuja hacia arriba los objetos sumergidos. Si el peso del agua desalojada es mayor que el peso del objeto, flota.',
      zh: '水会向上推浸入其中的物体。如果排开水的重量大于物体自重，物体就会浮起；反之则下沉。',
    },
    realLifeMeaning: {
      en: 'Giant steel cruise ships float easily because their hollow hulls displace an immense volume of water, generating a buoyant force greater than their heavy mass.',
      bn: 'বিশাল ইস্পাতের জাহাজ সহজেই পানিতে ভাসে কারণ তার ফাঁপা অংশ বিপুল পরিমাণ পানি অপসারণ করে বিশাল প্লবতা সৃষ্টি করে।',
      es: 'Un barco gigante de acero flota porque su casco hueco desplaza un volumen masivo de agua, creando un empuje gigantesco.',
      zh: '巨大的钢制轮船可以轻松漂浮，因为其空心的船体排开了巨大体积的水，产生的浮力大于其自身的重力。',
    },
    realLifeAnimationSteps: [
      {
        frameTitle: {
          en: '1. Submerging an Object in Water Tank',
          bn: '১. পানির ট্যাঙ্কে বস্তু নিমজ্জিত করা',
          es: '1. Sumergir un objeto en un tanque de agua',
          zh: '1. 将物体浸入水槽中',
        },
        description: {
          en: 'As the block sinks into the beaker, water spills over into the measuring cup.',
          bn: 'ব্লকটি বিকারে ডোবার সাথে সাথে অতিরিক্ত পানি পরিমাপক পাত্রে উপচে পড়ে।',
          es: 'A medida que el bloque se sumerge, el agua se desborda en el recipiente medidor.',
          zh: '当木块沉入烧杯时，水溢出并流入量杯。',
        },
        visualType: 'water_tank_displacement',
      },
      {
        frameTitle: {
          en: '2. Weighing Displaced Fluid',
          bn: '২. অপসারিত তরল ওজন করা',
          es: '2. Pesando el fluido desalojado',
          zh: '2. 测量排开流体的重力',
        },
        description: {
          en: 'The weight of the spilled water exactly equals the upward Buoyant Force (Fb).',
          bn: 'উপচে পড়া পানির ওজন ঠিক ঊর্ধ্বমুখী প্লবতা বলের (Fb) সমান।',
          es: 'El peso del agua derramada equivale exactamente a la fuerza de empuje (Fb).',
          zh: '溢出的水的重力刚好等于向上的浮力 (Fb)。',
        },
        visualType: 'buoyancy_balance',
      },
    ],
    variables: [
      {
        symbol: 'F_b',
        name: { en: 'Buoyant Force', bn: 'প্লবতা বল', es: 'Fuerza de Empuje', zh: '浮力' },
        unit: 'N',
        description: {
          en: 'Upward force exerted by fluid',
          bn: 'তরল দ্বারা প্রযুক্ত উর্ধ্বমুখী বল',
          es: 'Fuerza vertical hacia arriba del fluido',
          zh: '流体施加的向上作用力',
        },
        defaultVal: 98,
        min: 0,
        max: 1000,
      },
      {
        symbol: 'ρ',
        name: { en: 'Fluid Density', bn: 'তরলের ঘনত্ব', es: 'Densidad del Fluido', zh: '流体密度' },
        unit: 'kg/m³',
        description: {
          en: 'Mass per unit volume of fluid (Water = 1000 kg/m³)',
          bn: 'তরলের প্রতি একক আয়তনের ভর (পানি = ১০০০ কেজি/মি³)',
          es: 'Masa por unidad de volumen',
          zh: '流体单位体积的质量（水 = 1000 kg/m³）',
        },
        defaultVal: 1000,
        min: 500,
        max: 2000,
        step: 50,
      },
      {
        symbol: 'V',
        name: { en: 'Submerged Volume', bn: 'নিমজ্জিত আয়তন', es: 'Volumen Sumergido', zh: '排开流体体积' },
        unit: 'm³',
        description: {
          en: 'Volume of object submerged under the fluid line',
          bn: 'তরলে ডুবে থাকা বস্তুর অংশের আয়তন',
          es: 'Volumen bajo la línea del fluido',
          zh: '物体浸入水面以下的体积',
        },
        defaultVal: 0.01,
        min: 0.001,
        max: 0.1,
        step: 0.005,
      },
      {
        symbol: 'g',
        name: { en: 'Gravity', bn: 'মহাকর্ষীয় ত্বরণ', es: 'Gravedad', zh: '重力加速度' },
        unit: 'm/s²',
        description: {
          en: 'Acceleration due to gravity (~9.81 m/s²)',
          bn: 'মহাকর্ষজ ত্বরণ (~৯.৮১ মি/সে²)',
          es: 'Aceleración gravitacional',
          zh: '重力加速度 (~9.81 m/s²)',
        },
        defaultVal: 9.81,
        min: 1.6,
        max: 25,
        step: 0.1,
      },
    ],
    derivedFormulas: [
      {
        targetSymbol: 'V',
        formulaTex: 'V = \\frac{F_b}{\\rho g}',
        calculate: ({ F_b, ρ, g }) => (ρ * g !== 0 ? F_b / (ρ * g) : 0),
        substitutionSteps: ({ F_b, ρ, g }, res) => [
          {
            en: `Substitute values: V = ${F_b} N / (${ρ} kg/m³ × ${g} m/s²)`,
            bn: `মান বসিয়ে: V = ${F_b} N / (${ρ} kg/m³ × ${g} মি/সে²)`,
            es: `Sustituir: V = ${F_b} N / (${ρ} kg/m³ × ${g} m/s²)`,
            zh: `代入数值: V = ${F_b} N / (${ρ} kg/m³ × ${g} m/s²)`,
          },
          {
            en: `Calculate volume: V = ${res.toFixed(4)} m³`,
            bn: `আয়তন নির্ণয়: V = ${res.toFixed(4)} m³`,
            es: `Resultado: V = ${res.toFixed(4)} m³`,
            zh: `计算结果: V = ${res.toFixed(4)} m³`,
          },
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ex_arch_1',
        title: {
          en: 'Buoyancy of a Submerged Cube',
          bn: 'একটি নিমজ্জিত কিউবের প্লবতা',
          es: 'Empuje de un Cubo Sumergido',
          zh: '浸没立方体的浮力计算',
        },
        question: {
          en: 'A cube displacing 0.02 m³ of fresh water (density = 1000 kg/m³). Calculate the buoyant force acting on it. (g = 9.8 m/s²)',
          bn: 'একটি কিউব ০.০২ মি³ তাজা পানি (ঘনত্ব = ১০০০ কেজি/মি³) অপসারিত করে। এটির ওপর প্লবতা বল কত হবে? (g = ৯.৮ মি/সে²)',
          es: 'Un cubo desplaza 0.02 m³ de agua dulce (1000 kg/m³). Calcula la fuerza de empuje.',
          zh: '一个排开 0.02 m³ 淡水（密度 = 1000 kg/m³）的立方体。计算其受到的浮力。(g = 9.8 m/s²)',
        },
        given: { ρ: 1000, V: 0.02, g: 9.8 },
        steps: [
          {
            en: 'Formula: Fb = ρ × V × g',
            bn: 'সূত্র: Fb = ρ × V × g',
            es: 'Fórmula: Fb = ρ × V × g',
            zh: '公式: Fb = ρ × V × g',
          },
          {
            en: 'Fb = 1000 × 0.02 × 9.8',
            bn: 'Fb = ১০০০ × ০.০২ × ৯.৮',
            es: 'Fb = 1000 × 0.02 × 9.8',
            zh: 'Fb = 1000 × 0.02 × 9.8',
          },
        ],
        answer: '196.00',
        unit: 'N',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_arch_1',
        question: {
          en: 'What happens to the buoyant force if a submarine moves from fresh river water to dense salt water?',
          bn: 'সাবমেরিন নদী থেকে অতিরিক্ত ঘন লবণাক্ত সাগরের পানিতে ঢুকলে প্লবতার কী পরিবর্তন হবে?',
          es: '¿Qué le pasa al empuje si un submarino pasa de agua dulce de río a agua salada densa del mar?',
          zh: '当潜艇从淡水河驶入密度较大的咸海水中时，浮力会发生什么变化？',
        },
        options: [
          { en: 'Buoyant force decreases', bn: 'প্লবতা হ্রাস পাবে', es: 'Disminuye', zh: '浮力减小' },
          { en: 'Buoyant force increases', bn: 'প্লবতা বৃদ্ধি পাবে', es: 'Aumenta', zh: '浮力增大' },
          { en: 'Buoyant force stays same', bn: 'প্লবতা অপরিবর্তিত থাকবে', es: 'Se mantiene igual', zh: '浮力不变' },
          { en: 'Buoyant force drops to zero', bn: 'প্লবতা শূন্য হয়ে যাবে', es: 'Cae a cero', zh: '浮力降为零' },
        ],
        correctIndex: 1,
        solution: {
          en: 'Since salt water has higher density (ρ), Fb = ρ V g increases proportionately.',
          bn: 'যেহেতু লবণাক্ত পানির ঘনত্ব (ρ) বেশি, তাই Fb = ρ V g অনুপাত অনুযায়ী প্লবতা বৃদ্ধি পায়।',
          es: 'Como el agua salada tiene mayor densidad (ρ), Fb aumenta.',
          zh: '因为盐水的密度 (ρ) 更高，所以 Fb = ρ V g 相应增大。',
        },
      },
    ],
    simulationType: 'archimedes_buoyancy',
    graphConfig: {
      title: {
        en: 'Buoyant Force vs Submerged Volume',
        bn: 'প্লবতা বল বনাম নিমজ্জিত আয়তন',
        es: 'Fuerza de Empuje vs Volumen',
        zh: '浮力 vs 浸入体积',
      },
      xAxisLabel: { en: 'Volume (m³)', bn: 'আয়তন (মি³)', es: 'Volumen (m³)', zh: '体积 (m³)' },
      xAxisUnit: 'm³',
      yAxisLabel: { en: 'Buoyant Force', bn: 'প্লবতা বল', es: 'Empuje', zh: '浮力' },
      yAxisUnit: 'N',
      generatePoints: ({ ρ = 1000, g = 9.81 }) => {
        const points = [];
        for (let vol = 0; vol <= 0.05; vol += 0.005) {
          points.push({ x: Number(vol.toFixed(3)), y: Number((ρ * vol * g).toFixed(2)) });
        }
        return points;
      },
    },
    relatedIds: ['newtons_second_law', 'kinetic_potential_energy'],
  },
  {
    id: 'projectile_motion',
    categoryId: 'mechanics',
    difficulty: 'intermediate',
    tags: ['Classical Mechanics', 'Kinematics', 'Parabola', 'Velocity', 'Trajectory'],
    title: {
      en: 'Projectile Motion Dynamics',
      bn: 'প্রাস বা প্রক্ষেপক গতি বিজ্ঞান',
      es: 'Movimiento de Proyectiles',
      zh: '抛体运动学',
    },
    formulaTex: 'R = \\frac{v_0^2 \\sin(2\\theta)}{g}',
    definition: {
      en: 'A projectile is an object moving in two dimensions under the single influence of gravity, tracing a parabolic trajectory.',
      bn: 'প্রাস হলো দ্বিমাত্রিক তলে অনুভূমিক ও উল্লম্ব উপাংশে অভিকর্ষ বলের অধীনে গতিশীল পরাবৃত্তাকার পথ অতিক্রমকারী বস্তু।',
      es: 'Un proyectil se mueve en dos dimensiones bajo la influencia de la gravedad, describiendo una trayectoria parabólica.',
      zh: '抛体是在重力作用下在二维平面内运动并沿抛物线轨迹运动的物体。',
    },
    simpleExplanation: {
      en: 'Launching an object at an angle creates a smooth curve. Gravity pulls it down while horizontal inertia keeps it moving forward.',
      bn: 'কোনো কোণে নিক্ষিপ্ত বস্তু একটি সুন্দর বক্রপথ তৈরি করে। অভিকর্ষ এটিকে নিচের দিকে টানে আর অনুভূমিক জড়তা সামনে নিয়ে যায়।',
      es: 'Lanzar un objeto en ángulo crea una curva parabólica suave. La gravedad lo atrae abajo mientras avanza.',
      zh: '斜向抛出物休会形成一条光滑的抛物线。重力将其向下拉，而水平惯性使其继续向前移动。',
    },
    realLifeMeaning: {
      en: 'Basketball players launch free throws at ~45 degrees to maximize horizontal distance while passing high above defenders.',
      bn: 'বাস্কেটবল খেলোয়াড়রা ডিফেন্ডারদের মাথার ওপর দিয়ে সর্বাধিক দূরত্বে বল পাঠাতে প্রায় ৪৫ ডিগ্রি কোণে থ্রো করেন।',
      es: 'Los jugadores de baloncesto lanzan tiros libres a ~45° para maximizar el alcance horizontal.',
      zh: '篮球运动员在大约 45 度角投篮，以在越过防守球员的同时实现最大的水平距离。',
    },
    realLifeAnimationSteps: [
      {
        frameTitle: {
          en: '1. Launch Velocity Components (Vx & Vy)',
          bn: '১. নিক্ষেপ বেগের উপাংশসমূহ (Vx ও Vy)',
          es: '1. Componentes de la Velocidad',
          zh: '1. 发射速度分量 (Vx 和 Vy)',
        },
        description: {
          en: 'Initial velocity splits into horizontal Vx = v₀ cos(θ) and vertical Vy = v₀ sin(θ).',
          bn: 'আদি বেগ অনুভূমিক Vx = v₀ cos(θ) এবং উল্লম্ব Vy = v₀ sin(θ) উপাংশে বিভক্ত হয়।',
          es: 'La velocidad inicial se divide en Vx horizontal y Vy vertical.',
          zh: '初速度分解为水平 Vx = v₀ cos(θ) 和垂直 Vy = v₀ sin(θ)。',
        },
        visualType: 'cannon_angle_split',
      },
      {
        frameTitle: {
          en: '2. Parabolic Trajectory Peak',
          bn: '২. পরাবৃত্তাকার পথের সর্বোচ্চ বিন্দু',
          es: '2. Cúspide de la Trayectoria',
          zh: '2. 抛物线轨迹最高点',
        },
        description: {
          en: 'At maximum height, vertical velocity Vy = 0. Only horizontal Vx remains.',
          bn: 'সর্বোচ্চ উচ্চতায় পৌঁছালে উল্লম্ব বেগ Vy = 0 হয়, কেবল অনুভূমিক Vx অবশিষ্ট থাকে।',
          es: 'En la altura máxima, Vy = 0. Solo permanece la velocidad horizontal Vx.',
          zh: '在最高点，垂直速度 Vy = 0。仅保留水平速度 Vx。',
        },
        visualType: 'parabola_vectors',
      },
    ],
    variables: [
      {
        symbol: 'v_0',
        name: { en: 'Initial Velocity', bn: 'আদি বেগ', es: 'Velocidad Inicial', zh: '初速度' },
        unit: 'm/s',
        description: { en: 'Speed at launch moment', bn: 'নিক্ষেপের মুহূর্তের বেগ', es: 'Velocidad de lanzamiento', zh: '发射瞬间的速度' },
        defaultVal: 25,
        min: 5,
        max: 100,
        step: 1,
      },
      {
        symbol: 'θ',
        name: { en: 'Launch Angle', bn: 'নিক্ষেপ কোণ', es: 'Ángulo de Lanzamiento', zh: '发射角度' },
        unit: 'degrees (°)',
        description: { en: 'Angle relative to horizontal ground', bn: 'অনুভূমিক তলের সাথে উৎপন্ন কোণ', es: 'Ángulo respecto al suelo', zh: '与水平地面的夹角' },
        defaultVal: 45,
        min: 5,
        max: 85,
        step: 5,
      },
      {
        symbol: 'R',
        name: { en: 'Horizontal Range', bn: 'অনুভূমিক পাল্লা', es: 'Alcance Horizontal', zh: '射程' },
        unit: 'm',
        description: { en: 'Total distance along horizontal x-axis', bn: 'অনুভূমিক x-অক্ষ বরাবর মোট অতিক্রান্ত দূরত্ব', es: 'Distancia total horizontal', zh: '沿水平方向的总距离' },
        defaultVal: 63.7,
        min: 0,
        max: 1000,
      },
      {
        symbol: 'g',
        name: { en: 'Gravity', bn: 'অভিকর্ষজ ত্বরণ', es: 'Gravedad', zh: '重力加速度' },
        unit: 'm/s²',
        description: { en: 'Earth gravity acceleration', bn: 'পৃথিবীর অভিকর্ষজ ত্বরণ', es: 'Gravedad terrestre', zh: '地球重力加速度' },
        defaultVal: 9.81,
        min: 1.6,
        max: 25,
      },
    ],
    derivedFormulas: [
      {
        targetSymbol: 'R',
        formulaTex: 'R = \\frac{v_0^2 \\sin(2\\theta)}{g}',
        calculate: ({ v_0, θ, g }) => {
          const rad = (θ * Math.PI) / 180;
          return (v_0 * v_0 * Math.sin(2 * rad)) / g;
        },
        substitutionSteps: ({ v_0, θ, g }, res) => [
          {
            en: `Convert angle: 2θ = ${2 * θ}°`,
            bn: `কোণ রূপান্তর: 2θ = ${2 * θ}°`,
            es: `Convertir ángulo: 2θ = ${2 * θ}°`,
            zh: `转换角度: 2θ = ${2 * θ}°`,
          },
          {
            en: `Substitute: R = (${v_0}² × sin(${2 * θ}°)) / ${g}`,
            bn: `মান বসিয়ে: R = (${v_0}² × sin(${2 * θ}°)) / ${g}`,
            es: `Sustituir: R = (${v_0}² × sin(${2 * θ}°)) / ${g}`,
            zh: `代入: R = (${v_0}² × sin(${2 * θ}°)) / ${g}`,
          },
          {
            en: `Range R = ${res.toFixed(2)} m`,
            bn: `পাল্লা R = ${res.toFixed(2)} মি`,
            es: `Alcance R = ${res.toFixed(2)} m`,
            zh: `射程 R = ${res.toFixed(2)} m`,
          },
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ex_proj_1',
        title: {
          en: 'Cannon Shot Range',
          bn: 'কামান বলের নিক্ষেপ পাল্লা',
          es: 'Alcance de Bala de Cañón',
          zh: '加农炮射程计算',
        },
        question: {
          en: 'A cannon fires a ball at 30 m/s at an angle of 45°. Calculate the horizontal range R. (g = 9.8 m/s²)',
          bn: 'একটি কামান থেকে ৩০ মি/সে বেগে ৪৫° কোণে গোলা ছোড়া হলো। অনুভূমিক পাল্লা R নির্ণয় করো। (g = ৯.৮ মি/সে²)',
          es: 'Un cañón dispara a 30 m/s a 45°. Calcula el alcance R. (g = 9.8 m/s²)',
          zh: '一门加农炮以 30 m/s 的速度、45° 的角度发射炮弹。计算水平射程 R。(g = 9.8 m/s²)',
        },
        given: { v_0: 30, θ: 45, g: 9.8 },
        steps: [
          {
            en: 'Formula: R = (v₀² × sin(2θ)) / g',
            bn: 'সূত্র: R = (v₀² × sin(2θ)) / g',
            es: 'Fórmula: R = (v₀² × sin(2θ)) / g',
            zh: '公式: R = (v₀² × sin(2θ)) / g',
          },
          {
            en: 'R = (30² × sin(90°)) / 9.8 = (900 × 1) / 9.8',
            bn: 'R = (৩০² × sin(৯০°)) / ৯.৮ = (৯০০ × ১) / ৯.৮',
            es: 'R = (30² × sin(90°)) / 9.8 = 900 / 9.8',
            zh: 'R = (30² × sin(90°)) / 9.8 = 900 / 9.8',
          },
        ],
        answer: '91.84',
        unit: 'm',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_proj_1',
        question: {
          en: 'At what launch angle (θ) is the horizontal range (R) maximum for a fixed initial velocity?',
          bn: 'নির্দিষ্ট আদি বেগের জন্য কত নিক্ষেপ কোণে (θ) অনুভূমিক পাল্লা (R) সর্বাধিক হয়?',
          es: '¿En qué ángulo de lanzamiento (θ) el alcance horizontal (R) es máximo?',
          zh: '对于给定的初速度，在什么发射角度 (θ) 下水平射程 (R) 最大？',
        },
        options: [
          { en: '30°', bn: '৩০°', es: '30°', zh: '30°' },
          { en: '45°', bn: '৪৫°', es: '45°', zh: '45°' },
          { en: '60°', bn: '৬০°', es: '60°', zh: '60°' },
          { en: '90°', bn: '৯০°', es: '90°', zh: '90°' },
        ],
        correctIndex: 1,
        solution: {
          en: 'Since sin(2θ) reaches its maximum value of 1 when 2θ = 90°, setting θ = 45° yields maximum range.',
          bn: 'যেহেতু sin(2θ) এর সর্বোচ্চ মান ১ যখন 2θ = ৯০°, তাই θ = ৪৫° হলে সর্বাধিক পাল্লা পাওয়া যায়।',
          es: 'Como sin(2θ) es máximo a 90°, θ = 45° produce el alcance máximo.',
          zh: '因为当 2θ = 90° 时 sin(2θ) 达到最大值 1，所以设 θ = 45° 时射程最大。',
        },
      },
    ],
    simulationType: 'projectile_3d',
    graphConfig: {
      title: {
        en: 'Projectile Trajectory (Height y vs Distance x)',
        bn: 'প্রাস এর গতিপথ (উচ্চতা y বনাম দূরত্ব x)',
        es: 'Trayectoria del Proyectil (y vs x)',
        zh: '抛体运动轨迹（高度 y vs 距离 x）',
      },
      xAxisLabel: { en: 'Horizontal Distance', bn: 'অনুভূমিক দূরত্ব', es: 'Distancia Horizontal', zh: '水平距离' },
      xAxisUnit: 'm',
      yAxisLabel: { en: 'Height', bn: 'উচ্চতা', es: 'Altura', zh: '高度' },
      yAxisUnit: 'm',
      generatePoints: ({ v_0 = 25, θ = 45, g = 9.81 }) => {
        const rad = (θ * Math.PI) / 180;
        const vx = v_0 * Math.cos(rad);
        const vy = v_0 * Math.sin(rad);
        const tFlight = (2 * vy) / g;
        const points = [];
        const numPoints = 25;
        for (let i = 0; i <= numPoints; i++) {
          const t = (tFlight * i) / numPoints;
          const x = vx * t;
          const y = vy * t - 0.5 * g * t * t;
          if (y >= 0) {
            points.push({ x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) });
          }
        }
        return points;
      },
    },
    relatedIds: ['newtons_second_law', 'kinetic_potential_energy'],
  },
  {
    id: 'kinetic_potential_energy',
    categoryId: 'mechanics',
    difficulty: 'basic',
    tags: ['Classical Mechanics', 'Energy', 'Work', 'Kinetic Energy', 'Potential Energy'],
    title: {
      en: 'Kinetic & Potential Energy',
      bn: 'গতিশক্তি ও বিভব শক্তি',
      es: 'Energía Cinética y Potencial',
      zh: '动能与势能',
    },
    formulaTex: 'E_k = \\frac{1}{2} m v^2 \\quad \\text{and} \\quad E_p = m g h',
    definition: {
      en: 'Energy is conserved in isolated systems. Potential Energy (Ep) transforms continuously into Kinetic Energy (Ek) as an object falls.',
      bn: 'বিচ্ছিন্ন ব্যবস্থায় শক্তি সংরক্ষিত থাকে। বস্তু নিচে পড়ার সময় বিভব শক্তি (Ep) ক্রমাগত গতিশক্তিতে (Ek) রূপান্তরিত হয়।',
      es: 'La energía se conserva. La Energía Potencial (Ep) se transforma en Energía Cinética (Ek) a medida que un objeto cae.',
      zh: '孤立系统中的能量守恒。当物体下落时，重力势能 (Ep) 连续转化为动能 (Ek)。',
    },
    simpleExplanation: {
      en: 'A roller coaster at the top of a hill has maximum potential energy. As it plunges down, height decreases and speed increases as potential turns into kinetic energy.',
      bn: 'পাহাড়ের চূড়ায় থাকা রোলার কোস্টারে সর্বাধিক বিভব শক্তি থাকে। যখন নিচে নামে, উচ্চতা কমে গতি বৃদ্ধি পায় কারণ বিভব শক্তি গতিশক্তিতে রূপ নেয়।',
      es: 'Una montaña rusa en la cima tiene máxima energía potencial. Al bajar, la altura disminuye y la velocidad aumenta.',
      zh: '在山顶上的过山车具有最大的势能。当它向下俯冲时，高度降低，速度增加，势能转化为动能。',
    },
    realLifeMeaning: {
      en: 'Hydroelectric dams convert high potential energy of dammed water into kinetic energy flowing down pipes to spin power turbines.',
      bn: 'জলবিদ্যুৎ বাঁধ উঁচুতে জমা পানির উচ্চ বিভব শক্তিকে নিচে প্রবাহিত করে পানির তীব্র গতিশক্তিতে রূপান্তরিত করে টারবাইন ঘোরায়।',
      es: 'Las presas hidroeléctricas convierten la energía potencial del agua a gran altura en energía cinética para girar turbinas.',
      zh: '水电站大坝将水库中水的高势能转化为顺管道流下的动能，从而旋转水轮机发电机。',
    },
    realLifeAnimationSteps: [
      {
        frameTitle: {
          en: '1. Roller Coaster Summit Peak',
          bn: '১. রোলার কোস্টারের সর্বোচ্চ চূড়া',
          es: '1. Cima de la Montaña Rusa',
          zh: '1. 过山车顶峰',
        },
        description: {
          en: 'At rest at height h, total mechanical energy is 100% Potential Energy (Ep = mgh).',
          bn: 'উচ্চতা h তে স্থির থাকা অবস্থায় মোট যান্ত্রিক শক্তির ১০০% বিভব শক্তি (Ep = mgh)।',
          es: 'En la cima, toda la energía mecánica es Energía Potencial (Ep).',
          zh: '在高度 h 处静止时，总机械能为 100% 势能 (Ep = mgh)。',
        },
        visualType: 'coaster_energy_bar',
      },
      {
        frameTitle: {
          en: '2. Mid-point Energy Crossover',
          bn: '২. মধ্যবিন্দুতে শক্তি রূপান্তর',
          es: '2. Conversión a Mitad de Cesta',
          zh: '2. 中点能量转换',
        },
        description: {
          en: 'As it accelerates down, Ep decreases and Ek = 1/2 mv² increases proportionally. Total E remains constant.',
          bn: 'নিচে নামার সাথে সাথে Ep কমে এবং Ek = 1/2 mv² সমানুপাতিক বাড়ে। মোট E ধ্রুবক থাকে।',
          es: 'Al bajar, Ep disminuye y Ek aumenta proporcionalmente. La energía total E se conserva.',
          zh: '在向下加速的过程中，Ep 减少，Ek = 1/2 mv² 相应增加。总能量 E 保持不变。',
        },
        visualType: 'energy_transfer_pie',
      },
    ],
    variables: [
      {
        symbol: 'm',
        name: { en: 'Mass', bn: 'ভর', es: 'Masa', zh: '质量' },
        unit: 'kg',
        description: { en: 'Mass of object', bn: 'বস্তুর ভর', es: 'Masa del objeto', zh: '物体的质量' },
        defaultVal: 5,
        min: 1,
        max: 50,
      },
      {
        symbol: 'v',
        name: { en: 'Velocity', bn: 'বেগ', es: 'Velocidad', zh: '速度' },
        unit: 'm/s',
        description: { en: 'Speed of movement', bn: 'চলন বেগ', es: 'Velocidad de movimiento', zh: '运动速度' },
        defaultVal: 10,
        min: 0,
        max: 50,
      },
      {
        symbol: 'h',
        name: { en: 'Height', bn: 'উচ্চতা', es: 'Altura', zh: '高度' },
        unit: 'm',
        description: { en: 'Height above ground reference', bn: 'ভূপৃষ্ঠ থেকে উচ্চতা', es: 'Altura sobre el suelo', zh: '距离地面的高度' },
        defaultVal: 15,
        min: 0,
        max: 100,
      },
    ],
    derivedFormulas: [
      {
        targetSymbol: 'E_k',
        formulaTex: 'E_k = \\frac{1}{2} m v^2',
        calculate: ({ m, v }) => 0.5 * m * v * v,
        substitutionSteps: ({ m, v }, res) => [
          {
            en: `Calculate: Ek = 0.5 × ${m} kg × (${v} m/s)²`,
            bn: `হিসাব: Ek = ০.৫ × ${m} কেজি × (${v} মি/সে)²`,
            es: `Calcular: Ek = 0.5 × ${m} kg × (${v} m/s)²`,
            zh: `计算: Ek = 0.5 × ${m} kg × (${v} m/s)²`,
          },
          {
            en: `Kinetic Energy Ek = ${res.toFixed(1)} Joules (J)`,
            bn: `গতিশক্তি Ek = ${res.toFixed(1)} জুল (J)`,
            es: `Energía Cinética Ek = ${res.toFixed(1)} J`,
            zh: `动能 Ek = ${res.toFixed(1)} 焦耳 (J)`,
          },
        ],
      },
      {
        targetSymbol: 'E_p',
        formulaTex: 'E_p = mgh',
        calculate: ({ m, h }) => m * 9.81 * h,
        substitutionSteps: ({ m, h }, res) => [
          {
            en: `Calculate: Ep = ${m} kg × 9.81 m/s² × ${h} m`,
            bn: `হিসাব: Ep = ${m} কেজি × ৯.৮১ মি/সে² × ${h} মি`,
            es: `Calcular: Ep = ${m} kg × 9.81 m/s² × ${h} m`,
            zh: `计算: Ep = ${m} kg × 9.81 m/s² × ${h} m`,
          },
          {
            en: `Potential Energy Ep = ${res.toFixed(1)} Joules (J)`,
            bn: `বিভব শক্তি Ep = ${res.toFixed(1)} জুল (J)`,
            es: `Energía Potencial Ep = ${res.toFixed(1)} J`,
            zh: `重力势能 Ep = ${res.toFixed(1)} 焦耳 (J)`,
          },
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ex_ekep_1',
        title: {
          en: 'Pendulum Drop Energy',
          bn: 'পেন্ডুলাম মুক্ত করার শক্তি',
          es: 'Energía de Péndulo',
          zh: '单摆能量转换',
        },
        question: {
          en: 'A 2 kg metal ball is raised to a height of 5 meters. What is its potential energy? If dropped, what will be its velocity just before hit?',
          bn: 'একটি ২ কেজি ধাতব বল ৫ মিটার উঁচুতে তোলা হলো। এর বিভব শক্তি কত? নিচে পড়ার ঠিক আগের বেগ কত হবে?',
          es: 'Una bola de 2 kg se eleva a 5 m. ¿Cuál es su energía potencial? ¿Cuál será su velocidad al tocar el suelo?',
          zh: '将一个 2 kg 的金属球举高到 5 米。它的重力势能是多少？如果自由下落，在撞击前的速度是多少？',
        },
        given: { m: 2, h: 5 },
        steps: [
          {
            en: 'Potential Energy Ep = mgh = 2 × 9.8 × 5 = 98 J',
            bn: 'বিভব শক্তি Ep = mgh = ২ × ৯.৮ × ৫ = ৯৮ জুল',
            es: 'Energía Potencial Ep = mgh = 2 × 9.8 × 5 = 98 J',
            zh: '势能 Ep = mgh = 2 × 9.8 × 5 = 98 J',
          },
          {
            en: 'By conservation of energy: Ek = Ep => 1/2 m v² = 98 => v = √(2×98/2) = √98 ≈ 9.9 m/s',
            bn: 'শক্তি সংরক্ষণে: Ek = Ep => ১/২ m v² = ৯৮ => v = √(২×৯৮/২) = √৯৮ ≈ ৯.৯ মি/সে',
            es: 'Conservación de energía: v = √(2gh) = √(2 × 9.8 × 5) ≈ 9.9 m/s',
            zh: '能量守恒: v = √(2gh) = √(2 × 9.8 × 5) ≈ 9.9 m/s',
          },
        ],
        answer: '98.00 J (Potential) / 9.90 m/s (Velocity)',
        unit: 'J & m/s',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_ekep_1',
        question: {
          en: 'If a car doubles its speed from 20 m/s to 40 m/s, how much does its kinetic energy increase?',
          bn: 'একটি গাড়ির বেগ ২০ মি/সে থেকে দ্বিগুণ হয়ে ৪০ মি/সে হলে, তার গতিশক্তি কত গুণ বৃদ্ধি পাবে?',
          es: 'Si un coche duplica su velocidad de 20 m/s a 40 m/s, ¿cuánto aumenta su energía cinética?',
          zh: '如果汽车的速度从 20 m/s 翻倍到 40 m/s，其动能会增加多少？',
        },
        options: [
          { en: '2 times (Doubles)', bn: '২ গুণ (দ্বিগুণ)', es: '2 veces', zh: '2 倍' },
          { en: '3 times', bn: '৩ গুণ', es: '3 veces', zh: '3 倍' },
          { en: '4 times (Quadruples)', bn: '৪ গুণ (চার গুণ)', es: '4 veces', zh: '4 倍' },
          { en: '8 times', bn: '৮ গুণ', es: '8 veces', zh: '8 倍' },
        ],
        correctIndex: 2,
        solution: {
          en: 'Because Ek is proportional to velocity squared (v²), doubling v results in 2² = 4 times the kinetic energy.',
          bn: 'যেহেতু Ek বেগের বর্গের (v²) সমানুপাতিক, বেগ দ্বিগুণ করলে গতিশক্তি ২² = ৪ গুণ বৃদ্ধি পায়।',
          es: 'Como Ek es proporcional a v², duplicar la velocidad resulta en 2² = 4 veces más energía.',
          zh: '因为 Ek 与速度的平方 (v²) 成正比，速度翻倍会导致动能变为 2² = 4 倍。',
        },
      },
    ],
    simulationType: 'kinetic_potential',
    graphConfig: {
      title: {
        en: 'Energy Breakdown vs Height in Freefall',
        bn: 'মুক্তভাবে পতনের সময় উচ্চতা বনাম শক্তি',
        es: 'Energía vs Altura en Caída Libre',
        zh: '自由下落过程中能量 vs 高度',
      },
      xAxisLabel: { en: 'Height', bn: 'উচ্চতা', es: 'Altura', zh: '高度' },
      xAxisUnit: 'm',
      yAxisLabel: { en: 'Energy', bn: 'শক্তি', es: 'Energía', zh: '能量' },
      yAxisUnit: 'J',
      generatePoints: ({ m = 5, maxH = 20 }) => {
        const totalE = m * 9.81 * maxH;
        const points = [];
        for (let h = 0; h <= maxH; h += maxH / 10) {
          const ep = m * 9.81 * h;
          const ek = totalE - ep;
          points.push({
            x: Number(h.toFixed(1)),
            y: Number(ep.toFixed(1)),
            secondaryY: Number(ek.toFixed(1)),
          });
        }
        return points;
      },
    },
    relatedIds: ['newtons_second_law', 'work_power_energy', 'momentum_impulse'],
  },
  {
    id: 'ohms_law',
    categoryId: 'electromagnetism',
    difficulty: 'basic',
    tags: ['Electromagnetism', 'Circuits', 'Voltage', 'Current', 'Resistance', 'Power'],
    title: {
      en: "Ohm's Law & Circuit Power",
      bn: 'ওহমের সূত্র ও তড়িৎ ক্ষমতা',
      es: 'Ley de Ohm y Potencia Eléctrica',
      zh: '欧姆定律与电功率',
    },
    formulaTex: 'V = IR \\quad \\text{and} \\quad P = VI',
    definition: {
      en: 'The electric current (I) flowing through a conductor between two points is directly proportional to the voltage (V) across the two points and inversely proportional to resistance (R).',
      bn: 'স্থির তাপমাত্রায় কোনো পরিবাহীর মধ্য দিয়ে প্রবাহিত তড়িৎ প্রবাহ (I) পরিবাহীর দুই প্রান্তের বিভব পার্থক্যের (V) সমানুপাতিক এবং রোধের (R) ব্যস্তানুপাতিক।',
      es: 'La corriente (I) que fluye por un conductor es proporcional al voltaje (V) e inversamente proporcional a la resistencia (R).',
      zh: '通过导体的电流 (I) 与加在导体两端的电压 (V) 成正比，与导体的电阻 (R) 成反比。',
    },
    simpleExplanation: {
      en: 'Voltage is the water pressure pushing through a hose. Current is how fast water flows. Resistance is a narrow squeeze in the hose.',
      bn: 'ভোল্টেজ হলো পাইপে পানির চাপ। কারেন্ট হলো পানি প্রবাহের গতি। আর রোধ হলো পাইপের সরু বাধা।',
      es: 'El voltaje es la presión del agua en una manguera. La corriente es el caudal de agua. La resistencia es un estrangulamiento.',
      zh: '电压就像水管中推动水流的水压。电流是水流速度。电阻是水管变狭窄受到的阻力。',
    },
    realLifeMeaning: {
      en: 'Smartphone fast chargers increase voltage (e.g., from 5V to 12V) so more electric power (P = VI) flows without needing dangerously thick copper wires.',
      bn: 'স্মার্টফোনের ফাস্ট চার্জার ভোল্টেজ বাড়ায় (যেমন ৫V থেকে ১২V), যাতে তার না বাড়িয়ে বেশি ক্ষমতা (P = VI) দ্রুত ফোন চার্জ করতে পারে।',
      es: 'Los cargadores rápidos aumentan el voltaje para suministrar más potencia (P = VI) sin sobrecalentar cables.',
      zh: '手机快充提升电压（例如从 5V 到 12V），从而提供更高的功率 (P = VI)，无需过粗的导线。',
    },
    realLifeAnimationSteps: [
      {
        frameTitle: {
          en: '1. Battery Push & Electron Flow',
          bn: '১. ব্যাটারির বিভব পার্থক্য ও ইলেকট্রন প্রবাহ',
          es: '1. Empuje de Batería y Flujo de Electrones',
          zh: '1. 电池电压与电子流动',
        },
        description: {
          en: 'Higher voltage (V) forces electrons to drift faster through the circuit loop.',
          bn: 'উচ্চ ভোল্টেজ (V) ইলেকট্রনগুলোকে বর্তনীর মধ্য দিয়ে দ্রুত প্রবাহে বাধ্য করে।',
          es: 'Un mayor voltaje fuerza a los electrones a moverse más rápido por el circuito.',
          zh: '更高的电压 (V) 促使电子在电路回路中更快移动。',
        },
        visualType: 'battery_circuit_loop',
      },
      {
        frameTitle: {
          en: '2. Resistor Heating & Restriction',
          bn: '২. রেজিস্টর বা রোধকের বাধা ও উত্তাপ',
          es: '2. Restricción y Calentamiento de Resistencia',
          zh: '2. 电阻发热与限流作用',
        },
        description: {
          en: 'Electrons collide with atoms in the resistor (R), generating heat and limiting current (I).',
          bn: 'ইলেকট্রন রোধকের (R) পরমাণুর সাথে ধাক্কা খেয়ে তাপ উৎপন্ন করে এবং কারেন্ট (I) সীমিত রাখে।',
          es: 'Los electrones chocan en la resistencia generándole calor y limitando la corriente.',
          zh: '电子在电阻器 (R) 中与原子发生碰撞，产生热量并限制电流 (I)。',
        },
        visualType: 'resistor_atomic_friction',
      },
    ],
    variables: [
      {
        symbol: 'V',
        name: { en: 'Voltage', bn: 'বিভব পার্থক্য / ভোল্টেজ', es: 'Voltaje', zh: '电压' },
        unit: 'V (Volt)',
        description: { en: 'Potential difference driving electric charge', bn: 'চার্জ চালনা করার বিভব পার্থক্য', es: 'Diferencia de potencial', zh: '驱动电荷移动的电势差' },
        defaultVal: 12,
        min: 1,
        max: 240,
        step: 1,
      },
      {
        symbol: 'R',
        name: { en: 'Resistance', bn: 'রোধ', es: 'Resistencia', zh: '电阻' },
        unit: 'Ω (Ohm)',
        description: { en: 'Opposition to current flow', bn: 'তড়িৎ প্রবাহের প্রতি বাধা', es: 'Oposición al flujo de corriente', zh: '对电流流动的阻碍力' },
        defaultVal: 4,
        min: 0.5,
        max: 100,
        step: 0.5,
      },
      {
        symbol: 'I',
        name: { en: 'Current', bn: 'তড়িৎ প্রবাহ', es: 'Corriente', zh: '电流' },
        unit: 'A (Ampere)',
        description: { en: 'Flow rate of electric charge', bn: 'চার্জ প্রবাহের হার', es: 'Tasa de flujo de carga', zh: '电荷定向移动的速率' },
        defaultVal: 3,
        min: 0.1,
        max: 50,
      },
    ],
    derivedFormulas: [
      {
        targetSymbol: 'I',
        formulaTex: 'I = \\frac{V}{R}',
        calculate: ({ V, R }) => (R !== 0 ? V / R : 0),
        substitutionSteps: ({ V, R }, res) => [
          {
            en: `Substitute values: I = ${V} V / ${R} Ω`,
            bn: `মান বসিয়ে: I = ${V} V / ${R} Ω`,
            es: `Sustituir: I = ${V} V / ${R} Ω`,
            zh: `代入: I = ${V} V / ${R} Ω`,
          },
          {
            en: `Current I = ${res.toFixed(2)} Amperes (A)`,
            bn: `তড়িৎ প্রবাহ I = ${res.toFixed(2)} অ্যাম্পিয়ার (A)`,
            es: `Corriente I = ${res.toFixed(2)} A`,
            zh: `电流 I = ${res.toFixed(2)} 安培 (A)`,
          },
        ],
      },
      {
        targetSymbol: 'P',
        formulaTex: 'P = VI',
        calculate: ({ V, R }) => {
          const I = R !== 0 ? V / R : 0;
          return V * I;
        },
        substitutionSteps: ({ V, R }, res) => [
          {
            en: `First calculate I = ${V} / ${R} = ${(V / R).toFixed(2)} A`,
            bn: `প্রথমে কারেন্ট I = ${V} / ${R} = ${(V / R).toFixed(2)} A`,
            es: `Calcular I = ${(V / R).toFixed(2)} A`,
            zh: `首先计算 I = ${(V / R).toFixed(2)} A`,
          },
          {
            en: `Power P = V × I = ${V} × ${(V / R).toFixed(2)} = ${res.toFixed(1)} Watts (W)`,
            bn: `ক্ষমতা P = V × I = ${V} × ${(V / R).toFixed(2)} = ${res.toFixed(1)} ওয়াট (W)`,
            es: `Potencia P = ${res.toFixed(1)} W`,
            zh: `电功率 P = ${res.toFixed(1)} 瓦特 (W)`,
          },
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ex_ohm_1',
        title: {
          en: 'Light Bulb Current & Power',
          bn: 'লাইট বাল্বের কারেন্ট ও পাওয়ার',
          es: 'Corriente y Potencia de una Bombilla',
          zh: '灯泡电流与功率计算',
        },
        question: {
          en: 'A light bulb connected to a 120V household outlet has a resistance of 240 Ω. Calculate current and power dissipated.',
          bn: '১২০ ভোল্ট উৎসে যুক্ত একটি বাল্বের রোধ ২৪০ ওহম। কারেন্ট এবং অপচয় হওয়া ক্ষমতা বের করো।',
          es: 'Una bombilla conectada a 120V tiene una resistencia de 240 Ω. Calcula la corriente y potencia.',
          zh: '接在 120V 电源上的灯泡电阻为 240 Ω。计算其电流和消耗的电功率。',
        },
        given: { V: 120, R: 240 },
        steps: [
          {
            en: 'Current I = V / R = 120 V / 240 Ω = 0.5 A',
            bn: 'কারেন্ট I = V / R = ১২০ / ২৪০ = ০.৫ অ্যাম্পিয়ার',
            es: 'Corriente I = 120 / 240 = 0.5 A',
            zh: '电流 I = 120 / 240 = 0.5 A',
          },
          {
            en: 'Power P = V × I = 120 V × 0.5 A = 60 Watts',
            bn: 'পাওয়ার P = V × I = ১২০ × ০.৫ = ৬০ ওয়াট',
            es: 'Potencia P = 120 × 0.5 = 60 W',
            zh: '功率 P = 120 × 0.5 = 60 W',
          },
        ],
        answer: '0.50 A / 60.00 W',
        unit: 'A & W',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_ohm_1',
        question: {
          en: 'If resistance in a simple circuit is doubled while keeping voltage constant, what happens to the electric current?',
          bn: 'ভোল্টেজ স্থির রেখে যদি কোনো সার্কিটের রোধ দ্বিগুণ করা হয়, তবে কারেন্টের কী ঘটবে?',
          es: 'Si se duplica la resistencia manteniendo el voltaje constante, ¿qué pasa con la corriente?',
          zh: '如果保持电压不变而将电路中的电阻翻倍，电流会发生什么变化？',
        },
        options: [
          { en: 'It doubles', bn: 'দ্বিগুণ হবে', es: 'Se duplica', zh: '翻倍' },
          { en: 'It quadruples', bn: 'চার গুণ হবে', es: 'Se cuadruplica', zh: '变为 4 倍' },
          { en: 'It drops to half', bn: 'অর্ধেক হয়ে যাবে', es: 'Se reduce a la mitad', zh: '减半' },
          { en: 'It drops to zero', bn: 'শূন্য হয়ে যাবে', es: 'Cae a cero', zh: '降为零' },
        ],
        correctIndex: 2,
        solution: {
          en: 'According to I = V / R, current is inversely proportional to resistance R. Doubling R cuts current I in half.',
          bn: 'I = V / R সূত্রানুসারে, কারেন্ট রোধ R এর ব্যস্তানুপাতিক। রোধ দ্বিগুণ করলে কারেন্ট অর্ধেক হয়ে যায়।',
          es: 'Como I = V / R, duplicar R reduce I a la mitad.',
          zh: '根据 I = V / R，电流与电阻 R 成反比。电阻 R 翻倍会使电流 I 减半。',
        },
      },
    ],
    simulationType: 'ohms_circuit',
    graphConfig: {
      title: {
        en: 'Voltage vs Current (I-V Curve)',
        bn: 'ভোল্টেজ বনাম কারেন্ট (I-V কার্ভ)',
        es: 'Curva Voltaje vs Corriente',
        zh: '电压 vs 电流 (I-V 曲线)',
      },
      xAxisLabel: { en: 'Voltage', bn: 'ভোল্টেজ', es: 'Voltaje', zh: '电压' },
      xAxisUnit: 'V',
      yAxisLabel: { en: 'Current', bn: 'কারেন্ট', es: 'Corriente', zh: '电流' },
      yAxisUnit: 'A',
      generatePoints: ({ R = 10 }) => {
        const points = [];
        for (let v = 0; v <= 100; v += 10) {
          points.push({ x: v, y: Number((v / R).toFixed(2)) });
        }
        return points;
      },
    },
    relatedIds: ['work_power_energy'],
  },
  {
    id: 'universal_gravitation',
    categoryId: 'mechanics',
    difficulty: 'advanced',
    tags: ['Classical Mechanics', 'Gravitation', 'Astrophysics', 'Mass', 'Orbits'],
    title: {
      en: "Newton's Law of Universal Gravitation",
      bn: 'নিউটনীয় মহাকর্ষ সূত্র',
      es: 'Ley de Gravitación Universal',
      zh: '万有引力定律',
    },
    formulaTex: 'F = G \\frac{m_1 m_2}{r^2}',
    definition: {
      en: 'Every particle attracts every other particle with a gravitational force directly proportional to the product of their masses and inversely proportional to the square of the distance between their centers.',
      bn: 'মহাবিশ্বের প্রতিটি বস্তু কণা একে অপরকে নিজের দিকে আকর্ষণ করে। এই আকর্ষণ বলের মান বস্তুকণাদ্বয়ের ভরের গুণফলের সমানুপাতিক এবং দূরত্বের বর্গের ব্যস্তানুপাতিক।',
      es: 'Toda masa atrae a otra con una fuerza proporcional al producto de sus masas e inversamente proporcional al cuadrado de la distancia.',
      zh: '宇宙中的任何两个物体都互相吸引，引力的大小与两物体的质量乘积成正比，与两物体间距离的平方成反比。',
    },
    simpleExplanation: {
      en: 'Gravity binds planets in orbit. Larger masses pull with stronger force; pulling two objects further apart rapidly weakens gravity.',
      bn: 'মহাকর্ষ গ্রহগুলোকে কক্ষপথে ধরে রাখে। ভর যত বড় হয় আকর্ষণ বল তত বাড়ে; আর বস্তু দুটোকে দূরে সরালে আকর্ষণ দ্রুত কমে।',
      es: 'La gravedad mantiene a los planetas en órbita. Masas mayores atraen con más fuerza; alejarlas debilita la gravedad.',
      zh: '重力将行星约束在轨道上。质量越大引力越强；距离越远，引力急剧减弱。',
    },
    realLifeMeaning: {
      en: 'The Moon creates oceanic tides on Earth because its gravitational attraction (F) pulls Earth water towards it stronger than water on the opposite side.',
      bn: 'চাঁদের মহাকর্ষ বলের টানেই পৃথিবীতে সমুদ্রের জোয়ার-ভাটা সৃষ্টি হয়।',
      es: 'La Luna genera las mareas oceánicas en la Tierra debido a su atracción gravitacional.',
      zh: '月球的万有引力吸引地球表面的海水，从而在地球上形成了潮汐现象。',
    },
    realLifeAnimationSteps: [
      {
        frameTitle: {
          en: '1. Two Gravitating Planetary Bodies',
          bn: '১. দুটি আকর্ষণশীল মহাজাগতিক বস্তু',
          es: '1. Dos Cuerpos Gravitatorios',
          zh: '1. 两个相互吸引的星球',
        },
        description: {
          en: 'Mass m1 and Mass m2 pull on each other with equal and opposite force vectors.',
          bn: 'm1 ও m2 ভর দুটি সমান কিন্তু বিপরীতমুখী আকর্ষণ বল প্রয়োগ করে।',
          es: 'Masa m1 y m2 se atraen mutuamente con fuerzas iguales y opuestas.',
          zh: '质量 m1 和 m2 以大小相等、方向相反的引力矢量互相吸引。',
        },
        visualType: 'orbit_attraction_vectors',
      },
      {
        frameTitle: {
          en: '2. Inverse Square Law Distance Factor (r²)',
          bn: '২. ব্যস্তানুপাতিক বর্গ দূরত্ব নীতি (r²)',
          es: '2. Ley de la Inversa del Cuadrado',
          zh: '2. 距离平方反比律 (r²)',
        },
        description: {
          en: 'Doubling distance r between planet centers cuts gravitational pull down to 1/4th.',
          bn: 'গ্রহগুলোর কেন্দ্রের দূরত্ব r দ্বিগুণ করলে মহাকর্ষ বল কমে ১/৪ অংশ হয়ে যায়।',
          es: 'Duplicar la distancia r reduce la fuerza a 1/4 de su valor.',
          zh: '将星球中心距离 r 翻倍，万有引力衰减至原先的 1/4。',
        },
        visualType: 'inverse_square_grid',
      },
    ],
    variables: [
      {
        symbol: 'm_1',
        name: { en: 'Mass 1', bn: 'প্রথম বস্তুর ভর', es: 'Masa 1', zh: '质量 1' },
        unit: 'kg',
        description: { en: 'Mass of body 1', bn: 'প্রথম বস্তুর ভর', es: 'Masa del cuerpo 1', zh: '物体 1 的质量' },
        defaultVal: 5.97e24,
        min: 1e20,
        max: 1e26,
      },
      {
        symbol: 'm_2',
        name: { en: 'Mass 2', bn: 'দ্বিতীয় বস্তুর ভর', es: 'Masa 2', zh: '质量 2' },
        unit: 'kg',
        description: { en: 'Mass of body 2', bn: 'দ্বিতীয় বস্তুর ভর', es: 'Masa del cuerpo 2', zh: '物体 2 的质量' },
        defaultVal: 7.35e22,
        min: 1e20,
        max: 1e26,
      },
      {
        symbol: 'r',
        name: { en: 'Distance', bn: 'দূরত্ব', es: 'Distancia', zh: '距离' },
        unit: 'm',
        description: { en: 'Center-to-center distance', bn: 'কেন্দ্র থেকে কেন্দ্রের দূরত্ব', es: 'Distancia centro a centro', zh: '质心间距离' },
        defaultVal: 3.84e8,
        min: 1e6,
        max: 1e10,
      },
    ],
    derivedFormulas: [
      {
        targetSymbol: 'F',
        formulaTex: 'F = G \\frac{m_1 m_2}{r^2}',
        calculate: ({ m_1, m_2, r }) => {
          const G = 6.6743e-11;
          return (G * m_1 * m_2) / (r * r);
        },
        substitutionSteps: ({ m_1, m_2, r }, res) => [
          {
            en: `G = 6.674 × 10⁻¹¹ N·m²/kg²`,
            bn: `G = ৬.৬৭৪ × ১০⁻১১ N·m²/kg²`,
            es: `G = 6.674 × 10⁻¹¹ N·m²/kg²`,
            zh: `G = 6.674 × 10⁻¹¹ N·m²/kg²`,
          },
          {
            en: `Gravitational Force F = ${res.toExponential(3)} N`,
            bn: `মহাকর্ষ বল F = ${res.toExponential(3)} নিউটন`,
            es: `Fuerza Gravitacional F = ${res.toExponential(3)} N`,
            zh: `万有引力 F = ${res.toExponential(3)} N`,
          },
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ex_grav_1',
        title: {
          en: 'Earth-Moon Gravitational Attraction',
          bn: 'পৃথিবী-চাঁদ মহাকর্ষ আকর্ষণ',
          es: 'Atracción Tierra-Luna',
          zh: '地月引力计算',
        },
        question: {
          en: 'Calculate the gravitational attraction force between Earth (5.97×10²⁴ kg) and Moon (7.35×10²² kg) separated by 3.84×10⁸ meters.',
          bn: '৩.৮৪×১০⁸ মিটারে অবস্থিত পৃথিবী (৫.৯৭×১০²⁴ কেজি) ও চাঁদের (৭.৩৫×১০²² কেজি) মধ্যকার মহাকর্ষ বল কত?',
          es: 'Calcula la fuerza gravitacional entre la Tierra y la Luna.',
          zh: '计算相距 3.84×10⁸ 米的地球 (5.97×10²⁴ kg) 和月球 (7.35×10²² kg) 之间的万有引力。',
        },
        given: { m_1: 5.97e24, m_2: 7.35e22, r: 3.84e8 },
        steps: [
          {
            en: 'Formula: F = G (m1 m2) / r²',
            bn: 'সূত্র: F = G (m1 m2) / r²',
            es: 'Fórmula: F = G (m1 m2) / r²',
            zh: '公式: F = G (m1 m2) / r²',
          },
          {
            en: 'F = (6.674×10⁻¹¹ × 5.97×10²⁴ × 7.35×10²²) / (3.84×10⁸)²',
            bn: 'F = (৬.৬৭৪×১০⁻১১ × ৫.৯৭×১০²⁴ × ৭.৩৫×১০²²) / (৩.৮৪×১০⁸)²',
            es: 'F = (6.674×10⁻¹¹ × 5.97×10²⁴ × 7.35×10²²) / (3.84×10⁸)²',
            zh: 'F = (6.674×10⁻¹¹ × 5.97×10²⁴ × 7.35×10²²) / (3.84×10⁸)²',
          },
        ],
        answer: '1.98 × 10²⁰',
        unit: 'N',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_grav_1',
        question: {
          en: 'If the distance between two satellites is tripled, how does the gravitational attraction force change?',
          bn: 'দুটি উপগ্রহের মধ্যকার দূরত্ব ৩ গুণ করা হলে মহাকর্ষ বলের কী পরিবর্তন হবে?',
          es: 'Si la distancia entre dos satélites se triplica, ¿cómo cambia la fuerza gravitacional?',
          zh: '如果两颗人造卫星之间的距离增加到三倍，万有引力会如何变化？',
        },
        options: [
          { en: '1/3rd of original', bn: '১/৩ অংশ হবে', es: '1/3 del original', zh: '变为原先的 1/3' },
          { en: '1/9th of original', bn: '১/৯ অংশ হবে', es: '1/9 del original', zh: '变为原先的 1/9' },
          { en: '3 times original', bn: '৩ গুণ বৃদ্ধি পাবে', es: '3 veces mayor', zh: '变为 3 倍' },
          { en: '9 times original', bn: '৯ গুণ বৃদ্ধি পাবে', es: '9 veces mayor', zh: '变为 9 倍' },
        ],
        correctIndex: 1,
        solution: {
          en: 'Because gravity follows the inverse-square law (1/r²), tripling distance (3r) decreases force to 1/(3²) = 1/9th.',
          bn: 'যেহেতু মহাকর্ষ দূরত্ব বর্গের ব্যস্তানুপাতিক (1/r²), দূরত্ব ৩ গুণ বাড়ালে বল ১/(৩²) = ১/৯ অংশ হয়।',
          es: 'Por la ley del inverso del cuadrado, triplicar r reduce la fuerza a 1/9.',
          zh: '根据距离平方反比律 (1/r²)，将距离增大到 3 倍会导致引力减小为 1/(3²) = 1/9。',
        },
      },
    ],
    simulationType: 'gravity_orbit',
    graphConfig: {
      title: {
        en: 'Gravitational Force vs Distance (1/r² Law)',
        bn: 'মহাকর্ষ বল বনাম দূরত্ব (1/r² নীতি)',
        es: 'Fuerza vs Distancia (Ley 1/r²)',
        zh: '万有引力 vs 距离 (1/r² 规律)',
      },
      xAxisLabel: { en: 'Distance (×10⁸ m)', bn: 'দূরত্ব (×১০⁸ মি)', es: 'Distancia (×10⁸ m)', zh: '距离 (×10⁸ m)' },
      xAxisUnit: '10⁸ m',
      yAxisLabel: { en: 'Force (×10²⁰ N)', bn: 'বল (×১০²⁰ নিউটন)', es: 'Fuerza (×10²⁰ N)', zh: '引力 (×10²⁰ N)' },
      yAxisUnit: '10²⁰ N',
      generatePoints: () => {
        const points = [];
        const m1 = 5.97e24;
        const m2 = 7.35e22;
        const G = 6.6743e-11;
        for (let rFactor = 1; rFactor <= 10; rFactor += 1) {
          const r = rFactor * 1e8;
          const F = (G * m1 * m2) / (r * r);
          points.push({
            x: rFactor,
            y: Number((F / 1e20).toFixed(2)),
          });
        }
        return points;
      },
    },
    relatedIds: ['newtons_second_law', 'kinetic_potential_energy'],
  },
  {
    id: 'snells_law',
    categoryId: 'wave_optics',
    difficulty: 'intermediate',
    tags: ['Wave Optics & Waves', 'Optics', 'Refraction', 'Light', 'Snell'],
    title: {
      en: "Snell's Law of Refraction",
      bn: 'স্নেলের প্রতিসরণ সূত্র',
      es: 'Ley de Snell de la Refracción',
      zh: '斯涅尔折射定律',
    },
    formulaTex: 'n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2',
    definition: {
      en: 'The ratio of the sines of the angles of incidence and refraction is equivalent to the ratio of phase velocities in the two media, or the inverse ratio of indices of refraction.',
      bn: 'নির্দিষ্ট রঙের আলো ও নির্দিষ্ট দুটি মাধ্যমের ক্ষেত্রে আপতন কোণের সাইন এবং প্রতিসরণ কোণের সাইনের অনুপাত একটি ধ্রুবক সংখ্যা, যা মাধ্যমদ্বয়ের প্রতিসরাঙ্কের অনুপাতের সমান।',
      es: 'Relaciona los ángulos de incidencia y refracción cuando la luz pasa por dos medios con distintos índices de refracción.',
      zh: '当光线跨越两种介质边界时，入射角的正弦值与折射角的正弦值之比等于两介质光速之比，与介质折射率成反比。',
    },
    simpleExplanation: {
      en: 'Light bends when passing from air into water or glass because it slows down in denser materials, making straight drinking straws look bent in a cup.',
      bn: 'বাতাস থেকে পানি বা কাচে ঢোকার সময় আলোর গতি কমে বলে তা বেঁকে যায়, তাই গ্লাসে রাখা সোজা স্ট্রকে বাঁকা দেখায়।',
      es: 'La luz se dobla al pasar del aire al agua porque cambia de velocidad. Por eso una pajilla se ve doblada en un vaso.',
      zh: '光从空气进入水或玻璃时会发生折弯，因为光在密度较大的介质中传播较慢，因此直饮麦管在水中看起来是被折断的。',
    },
    realLifeMeaning: {
      en: 'Eyeglass lenses and camera zoom optics bend incoming light rays via Snell’s Law to focus crisp sharp images directly onto retina sensors.',
      bn: 'চশমার লেন্স এবং ক্যামেরার অপটিক্স স্নেলের সূত্র মেনে আলোকরশ্মি বাঁকিয়ে চোখে পরিষ্কার স্পষ্ট ছবি দেখতে সাহায্য করে।',
      es: 'Las lentes de los anteojos y cámaras doblan los rayos de luz usando la ley de Snell para enfocar imágenes nítidas.',
      zh: '眼镜片和相机变焦镜片利用斯涅尔定律折射入射光线，将清晰图像准确聚焦到视网膜感光上。',
    },
    realLifeAnimationSteps: [
      {
        frameTitle: {
          en: '1. Light Ray Crossing Boundary (Air to Water)',
          bn: '১. মাধ্যম সীমানা অতিক্রমী আলোকরশ্মি (বায়ু থেকে পানি)',
          es: '1. Rayo Cruzando la Frontera Aire-Agua',
          zh: '1. 光线穿过介质交界处（空气到水）',
        },
        description: {
          en: 'Incident ray at angle θ1 hits interface boundary between air (n1=1.0) and water (n2=1.33).',
          bn: 'θ1 আপতন কোণের রশ্মি বায়ু (n1=১.০) ও পানি (n2=১.৩৩) এর সংযোগস্থলে আপতিত হয়।',
          es: 'El rayo incidente con ángulo θ1 llega a la frontera entre aire (n1=1.0) y agua (n2=1.33).',
          zh: '入射光线以角度 θ1 照射到空气 (n1=1.0) 与水 (n2=1.33) 的交界面。',
        },
        visualType: 'laser_refraction_ray',
      },
      {
        frameTitle: {
          en: '2. Total Internal Reflection (TIR)',
          bn: '২. পূর্ণ অভ্যন্তরীণ প্রতিফলন (TIR)',
          es: '2. Reflexión Interna Total',
          zh: '2. 全反射现象 (TIR)',
        },
        description: {
          en: 'When going from dense to rare medium past Critical Angle, light bounces 100% inside, as used in Fiber Optic Internet!',
          bn: 'ঘন থেকে হালকা মাধ্যমে সংকট কোণ অতিক্রম করলে আলো ১০০% ভেতরে প্রতিফলিত হয়, যা ফাইবার অপটিক ইন্টারনেটে ব্যবহৃত হয়!',
          es: 'Superado el ángulo crítico, la luz se refleja 100% dentro, ¡como en la fibra óptica!',
          zh: '当从密介质射向疏介质且角度超过临界角时，光线发生 100% 全反射，这正是光纤宽带的原理！',
        },
        visualType: 'fiber_optic_internal_bounce',
      },
    ],
    variables: [
      {
        symbol: 'n_1',
        name: { en: 'Medium 1 Index', bn: 'প্রথম মাধ্যমের প্রতিসরাঙ্ক', es: 'Índice Medio 1', zh: '介质 1 折射率' },
        unit: 'ratio',
        description: { en: 'Refractive index of first medium (Air ≈ 1.0)', bn: 'প্রথম মাধ্যমের প্রতিসরাঙ্ক (বায়ু ≈ ১.০)', es: 'Índice del primer medio', zh: '第一种介质的折射率（空气 ≈ 1.0）' },
        defaultVal: 1.0,
        min: 1.0,
        max: 2.5,
        step: 0.05,
      },
      {
        symbol: 'θ_1',
        name: { en: 'Incident Angle', bn: 'আপতন কোণ', es: 'Ángulo de Incidencia', zh: '入射角' },
        unit: 'degrees (°)',
        description: { en: 'Angle relative to normal line', bn: 'অভিলম্বের সাথে উৎপন্ন কোণ', es: 'Ángulo respecto a la normal', zh: '与法线的夹角' },
        defaultVal: 45,
        min: 0,
        max: 85,
        step: 1,
      },
      {
        symbol: 'n_2',
        name: { en: 'Medium 2 Index', bn: 'দ্বিতীয় মাধ্যমের প্রতিসরাঙ্ক', es: 'Índice Medio 2', zh: '介质 2 折射率' },
        unit: 'ratio',
        description: { en: 'Refractive index of second medium (Water=1.33, Glass=1.5)', bn: 'দ্বিতীয় মাধ্যমের প্রতিসরাঙ্ক (পানি=১.৩৩, কাচ=১.৫)', es: 'Índice del segundo medio', zh: '第二种介质的折射率（水=1.33，玻璃=1.5）' },
        defaultVal: 1.33,
        min: 1.0,
        max: 2.5,
        step: 0.05,
      },
    ],
    derivedFormulas: [
      {
        targetSymbol: 'θ_2',
        formulaTex: '\\theta_2 = \\arcsin\\left(\\frac{n_1 \\sin\\theta_1}{n_2}\\right)',
        calculate: ({ n_1, θ_1, n_2 }) => {
          const rad1 = (θ_1 * Math.PI) / 180;
          const sin2 = (n_1 * Math.sin(rad1)) / n_2;
          if (sin2 > 1) return 90; // Total internal reflection
          return (Math.asin(sin2) * 180) / Math.PI;
        },
        substitutionSteps: ({ n_1, θ_1, n_2 }, res) => [
          {
            en: `Calculate sin(θ2) = (${n_1} × sin(${θ_1}°)) / ${n_2}`,
            bn: `sin(θ2) নির্ণয় = (${n_1} × sin(${θ_1}°)) / ${n_2}`,
            es: `Calcular sin(θ2) = (${n_1} × sin(${θ_1}°)) / ${n_2}`,
            zh: `计算 sin(θ2) = (${n_1} × sin(${θ_1}°)) / ${n_2}`,
          },
          {
            en: `Refracted Angle θ2 = ${res.toFixed(2)}°`,
            bn: `প্রতিসরণ কোণ θ2 = ${res.toFixed(2)}°`,
            es: `Ángulo Refractado θ2 = ${res.toFixed(2)}°`,
            zh: `折射角 θ2 = ${res.toFixed(2)}°`,
          },
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ex_snell_1',
        title: {
          en: 'Laser Beam into Glass Block',
          bn: 'কাচ ব্লকে লেজার রশি প্রবেশ',
          es: 'Rayo Láser en Bloque de Vidrio',
          zh: '激光束步入玻璃块',
        },
        question: {
          en: 'A laser ray in air (n1 = 1.0) enters a glass crown block (n2 = 1.5) at an incidence angle of 30°. Find refraction angle θ2.',
          bn: 'বায়ু থেকে (n1 = ১.০) একটি লেজার রশ্মি ৩০° আপতন কোণে কাচে (n2 = ১.৫) প্রবেশ করে। প্রতিসরণ কোণ θ2 নির্ণয় করো।',
          es: 'Un láser entra del aire al vidrio (n2=1.5) a 30°. Encuentra θ2.',
          zh: '一束在空气中的激光 (n1 = 1.0) 以 30° 入射角进入皇冠玻璃 (n2 = 1.5)。求折射角 θ2。',
        },
        given: { n_1: 1.0, θ_1: 30, n_2: 1.5 },
        steps: [
          {
            en: '1.0 × sin(30°) = 1.5 × sin(θ2) => 1.0 × 0.5 = 1.5 × sin(θ2)',
            bn: '১.০ × sin(৩০°) = ১.৫ × sin(θ2) => ০.৫ / ১.৫ = sin(θ2)',
            es: 'sin(θ2) = 0.5 / 1.5 = 0.333',
            zh: 'sin(θ2) = 0.5 / 1.5 = 0.333',
          },
          {
            en: 'θ2 = arcsin(0.333) = 19.47°',
            bn: 'θ2 = arcsin(০.৩৩৩) = ১৯.৪৭°',
            es: 'θ2 = arcsin(0.333) = 19.47°',
            zh: 'θ2 = arcsin(0.333) = 19.47°',
          },
        ],
        answer: '19.47',
        unit: 'degrees (°)',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_snell_1',
        question: {
          en: 'When light travels from an optically rare medium (e.g. Air, n=1.0) to a denser medium (e.g. Water, n=1.33), how does it bend?',
          bn: 'আলো যখন হালকা মাধ্যম (বায়ু, n=১.০) থেকে ঘন মাধ্যমে (পানি, n=১.৩৩) প্রবেশ করে, আলোর দিক কোন দিকে বাঁকে?',
          es: 'Cuando la luz pasa de un medio menos denso a uno más denso, ¿hacia dónde se dobla?',
          zh: '当光从光疏介质（如空气，n=1.0）射入光密介质（如水，n=1.33）时，光线会如何折射？',
        },
        options: [
          { en: 'Bends TOWARDS the normal line', bn: 'অভিলম্বের দিকে বাঁকে', es: 'Se dobla HACIA la normal', zh: '偏向法线' },
          { en: 'Bends AWAY from the normal line', bn: 'অভিলম্ব থেকে দূরে বাঁকে', es: 'Se aleja DE la normal', zh: '偏离法线' },
          { en: 'Does not bend at all', bn: 'একদম বাঁকে না', es: 'No se dobla', zh: '完全不折射' },
          { en: 'Reflects completely backwards always', bn: 'সবসময় সম্পূর্ণ পেছনে প্রতিফলিত হয়', es: 'Se refleja totalmente siempre', zh: '总是完全向后反射' },
        ],
        correctIndex: 0,
        solution: {
          en: 'Because n2 > n1, speed decreases in water, causing the light ray to bend closer TOWARDS the normal line (θ2 < θ1).',
          bn: 'যেহেতু n2 > n1, পানিতে আলোর গতি কমে যায়, তাই আলোকরশ্মি অভিলম্বের দিকে বাঁকে (θ2 < θ1)।',
          es: 'Como n2 > n1, la velocidad disminuye, doblando el rayo HACIA la normal.',
          zh: '因为 n2 > n1，光在水中的传播速度减慢，导致折射光线向法线靠拢偏折 (θ2 < θ1)。',
        },
      },
    ],
    simulationType: 'snells_optics',
    graphConfig: {
      title: {
        en: 'Refraction Angle (θ2) vs Incident Angle (θ1)',
        bn: 'প্রতিসরণ কোণ (θ2) বনাম আপতন কোণ (θ1)',
        es: 'Ángulo Refractado vs Incidente',
        zh: '折射角 (θ2) vs 入射角 (θ1)',
      },
      xAxisLabel: { en: 'Incident Angle θ1', bn: 'আপতন কোণ θ1', es: 'Ángulo Incidente θ1', zh: '入射角 θ1' },
      xAxisUnit: '°',
      yAxisLabel: { en: 'Refracted Angle θ2', bn: 'প্রতিসরণ কোণ θ2', es: 'Ángulo Refractado θ2', zh: '折射角 θ2' },
      yAxisUnit: '°',
      generatePoints: ({ n_1 = 1.0, n_2 = 1.33 }) => {
        const points = [];
        for (let angle = 0; angle <= 80; angle += 10) {
          const rad1 = (angle * Math.PI) / 180;
          const sin2 = (n_1 * Math.sin(rad1)) / n_2;
          const angle2 = Math.asin(sin2) * (180 / Math.PI);
          points.push({ x: angle, y: Number(angle2.toFixed(1)) });
        }
        return points;
      },
    },
    relatedIds: ['wave_equation'],
  },
  {
    id: 'wave_equation',
    categoryId: 'wave_optics',
    difficulty: 'basic',
    tags: ['Wave Optics & Waves', 'Waves', 'Frequency', 'Wavelength', 'Sound'],
    title: {
      en: 'Wave Equation',
      bn: 'তরঙ্গ সমীকরণ',
      es: 'Ecuación de Onda',
      zh: '波动方程',
    },
    formulaTex: 'v = f \\lambda',
    definition: {
      en: 'The wave speed (v) is equal to the product of its frequency (f) and wavelength (λ).',
      bn: 'তরঙ্গ বেগ (v) হলো এর কম্পাঙ্ক (f) এবং তরঙ্গদৈর্ঘ্যের (λ) গুণফলের সমান।',
      es: 'La velocidad de onda (v) es igual al producto de su frecuencia (f) y longitud de onda (λ).',
      zh: '波速 (v) 等于波的频率 (f) 与波长 (λ) 的乘积。',
    },
    simpleExplanation: {
      en: 'High frequency waves (like blue light or treble sound) wiggle rapidly with short distances between peaks. Low frequency waves have long stretches between peaks.',
      bn: 'উচ্চ কম্পাঙ্কের তরঙ্গের (যেমন নীল আলো) মোট স্পন্দন দ্রত এবং চূড়াগুলোর দূরত্ব কম থাকে।',
      es: 'Ondas de alta frecuencia oscilan rápido con picos cercanos. Las de baja frecuencia tienen picos alejados.',
      zh: '高频波（如蓝光或高音）振动迅速，波峰之间的距离较短。低频波的波峰间距较长。',
    },
    realLifeMeaning: {
      en: 'Radio stations broadcast music through electromagnetic waves traveling at speed of light (v = 3×10⁸ m/s). FM 100 MHz radio corresponds to λ = 3 meters wavelength.',
      bn: 'রেডিও স্টেশনগুলো আলোর বেগে (v = ৩×১০⁸ মি/সে) তরঙ্গ পাঠায়। ১০০ মেগাহার্টজ এফএম রেডিওর তরঙ্গদৈর্ঘ্য ৩ মিটার।',
      es: 'Las estaciones de radio emiten ondas a la velocidad de la luz. FM 100 MHz tiene una longitud λ = 3 metros.',
      zh: '无线电台以光速 (v = 3×10⁸ m/s) 传输电磁波。100 MHz FM 调频广播对应的波长 λ = 3 米。',
    },
    realLifeAnimationSteps: [
      {
        frameTitle: {
          en: '1. Sine Wave Crests & Troughs',
          bn: '১. সাইন তরঙ্গের চূড়া ও খাঁজ',
          es: '1. Crestas y Valles de Onda',
          zh: '1. 正弦波波峰与波谷',
        },
        description: {
          en: 'Wavelength (λ) is measured peak-to-peak. Frequency (f) counts cycles per second (Hz).',
          bn: 'তরঙ্গদৈর্ঘ্য (λ) চূড়া থেকে চূড়ার দূরত্ব। আর কম্পাঙ্ক (f) হলো প্রতি সেকেন্ডের স্পন্দন সংখ্যা (Hz)।',
          es: 'La longitud de onda (λ) se mide pico a pico. La frecuencia (f) es ciclos por segundo.',
          zh: '波长 (λ) 为波峰到波峰的距离。频率 (f) 计算每秒的周期数 (Hz)。',
        },
        visualType: 'sine_wave_oscillation',
      },
    ],
    variables: [
      {
        symbol: 'v',
        name: { en: 'Wave Velocity', bn: 'তরঙ্গ বেগ', es: 'Velocidad de Onda', zh: '波速' },
        unit: 'm/s',
        description: { en: 'Speed of wave propagation', bn: 'তরঙ্গ সঞ্চালনের বেগ', es: 'Velocidad de propagación', zh: '波的传播速度' },
        defaultVal: 340,
        min: 10,
        max: 3e8,
      },
      {
        symbol: 'f',
        name: { en: 'Frequency', bn: 'কম্পাঙ্ক', es: 'Frecuencia', zh: '频率' },
        unit: 'Hz (Hertz)',
        description: { en: 'Oscillation cycles per second', bn: 'প্রতি সেকেন্ডে স্পন্দনের সংখ্যা', es: 'Ciclos por segundo', zh: '每秒的振荡次数' },
        defaultVal: 440,
        min: 1,
        max: 2000,
        step: 10,
      },
      {
        symbol: 'λ',
        name: { en: 'Wavelength', bn: 'তরঙ্গদৈর্ঘ্য', es: 'Longitud de Onda', zh: '波长' },
        unit: 'm',
        description: { en: 'Distance between consecutive crests', bn: 'পর পর দুটি চূড়ার মধ্যবর্তী দূরত্ব', es: 'Distancia entre crestas', zh: '相邻波峰间的距离' },
        defaultVal: 0.77,
        min: 0.01,
        max: 10,
      },
    ],
    derivedFormulas: [
      {
        targetSymbol: 'v',
        formulaTex: 'v = f \\lambda',
        calculate: ({ f, λ }) => f * λ,
        substitutionSteps: ({ f, λ }, res) => [
          {
            en: `Calculate: v = ${f} Hz × ${λ} m`,
            bn: `হিসাব: v = ${f} Hz × ${λ} মি`,
            es: `Calcular: v = ${f} Hz × ${λ} m`,
            zh: `计算: v = ${f} Hz × ${λ} m`,
          },
          {
            en: `Velocity v = ${res.toFixed(2)} m/s`,
            bn: `বেগ v = ${res.toFixed(2)} মি/সে`,
            es: `Velocidad v = ${res.toFixed(2)} m/s`,
            zh: `波速 v = ${res.toFixed(2)} m/s`,
          },
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ex_wave_1',
        title: {
          en: 'Musical Note Sound Speed',
          bn: 'সঙ্গীত নোটের শব্দের বেগ',
          es: 'Velocidad de Nota Musical',
          zh: '音符声速计算',
        },
        question: {
          en: 'Concert pitch A4 has a frequency f = 440 Hz in air. If wavelength λ = 0.78 m, calculate speed of sound v.',
          bn: 'বাতাসে A4 নোটের কম্পাঙ্ক f = ৪৪০ হার্টজ এবং তরঙ্গদৈর্ঘ্য λ = ০.৭৮ মিটার হলে শব্দের বেগ v কত?',
          es: 'La nota A4 tiene f = 440 Hz y λ = 0.78 m. Calcula la velocidad del sonido.',
          zh: '音乐标准音 A4 在空气中的频率 f = 440 Hz。如果波长 λ = 0.78 m，计算声速 v。',
        },
        given: { f: 440, λ: 0.78 },
        steps: [
          {
            en: 'Formula: v = f × λ',
            bn: 'সূত্র: v = f × λ',
            es: 'Fórmula: v = f × λ',
            zh: '公式: v = f × λ',
          },
          {
            en: 'v = 440 Hz × 0.78 m = 343.2 m/s',
            bn: 'v = ৪৪০ × ০.৭৮ = ৩৪৩.২ মি/সে',
            es: 'v = 440 × 0.78 = 343.2 m/s',
            zh: 'v = 440 × 0.78 = 343.2 m/s',
          },
        ],
        answer: '343.20',
        unit: 'm/s',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_wave_1',
        question: {
          en: 'If wave frequency is doubled while wave propagation speed remains constant, what happens to wavelength?',
          bn: 'যদি তরঙ্গের বেগ স্থির রেখে কম্পাঙ্ক দ্বিগুণ করা হয়, তবে তরঙ্গদৈর্ঘ্যের কী ঘটবে?',
          es: 'Si la frecuencia se duplica mientras la velocidad de onda se mantiene constante, ¿qué le pasa a la longitud de onda?',
          zh: '如果波速保持不变，而波的频率翻倍，波长会发生什么变化？',
        },
        options: [
          { en: 'Halves (1/2)', bn: 'অর্ধেক হবে (১/২)', es: 'Se reduce a la mitad', zh: '减半 (1/2)' },
          { en: 'Doubles (2x)', bn: 'দ্বিগুণ হবে (২x)', es: 'Se duplica', zh: '翻倍 (2x)' },
          { en: 'Stays the same', bn: 'একই থাকবে', es: 'Permanece igual', zh: '保持不变' },
          { en: 'Quadruples (4x)', bn: 'চার গুণ হবে (৪x)', es: 'Se cuadruplica', zh: '变为四倍 (4x)' },
        ],
        correctIndex: 0,
        solution: {
          en: 'Since λ = v / f, wavelength is inversely proportional to frequency. Doubling f cuts λ in half.',
          bn: 'যেহেতু λ = v / f, তরঙ্গদৈর্ঘ্য কম্পাঙ্কের ব্যস্তানুপাতিক। কম্পাঙ্ক f দ্বিগুণ করলে λ অর্ধেক হয়ে যায়।',
          es: 'Como λ = v / f, duplicar f reduce λ a la mitad.',
          zh: '因为 λ = v / f，波长与频率成反比。将 f 翻倍会将 λ 减半。',
        },
      },
    ],
    simulationType: 'wave_equation',
    graphConfig: {
      title: {
        en: 'Wavelength vs Frequency (for fixed v = 340 m/s)',
        bn: 'তরঙ্গদৈর্ঘ্য বনাম কম্পাঙ্ক (বেগ ৩৪০ মি/সে স্থির রেখে)',
        es: 'Longitud de Onda vs Frecuencia',
        zh: '波长 vs 频率（在恒定 v = 340 m/s 下）',
      },
      xAxisLabel: { en: 'Frequency', bn: 'কম্পাঙ্ক', es: 'Frecuencia', zh: '频率' },
      xAxisUnit: 'Hz',
      yAxisLabel: { en: 'Wavelength', bn: 'তরঙ্গদৈর্ঘ্য', es: 'Longitud de Onda', zh: '波长' },
      yAxisUnit: 'm',
      generatePoints: ({ v = 340 }) => {
        const points = [];
        for (let freq = 50; freq <= 1000; freq += 50) {
          points.push({ x: freq, y: Number((v / freq).toFixed(3)) });
        }
        return points;
      },
    },
    relatedIds: ['snells_law'],
  },
  ...ADDITIONAL_PHYSICS_TOPICS,
];
