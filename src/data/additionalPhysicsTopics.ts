import { FormulaTopic } from '../types/physics';

export const ADDITIONAL_PHYSICS_TOPICS: FormulaTopic[] = [
  // 1. THERMODYNAMICS: Ideal Gas Law
  {
    id: 'ideal_gas_law',
    categoryId: 'thermodynamics',
    difficulty: 'intermediate',
    tags: ['Thermodynamics', 'Ideal Gas', 'Pressure', 'Temperature', 'Gases'],
    title: {
      en: 'Ideal Gas Law',
      bn: 'আদর্শ গ্যাস সমীকরণ',
      es: 'Ley de los Gases Ideales',
      zh: '理想气体状态方程',
    },
    formulaTex: 'PV = nRT',
    definition: {
      en: 'The equation of state of a hypothetical ideal gas that relates pressure, volume, amount of gas, and absolute temperature.',
      bn: 'একটি কাল্পনিক আদর্শ গ্যাসের চাপ, আয়তন, মোল সংখ্যা এবং পরম তাপমাত্রার পারস্পরিক সম্পর্কযুক্ত সমীকরণ।',
      es: 'Ecuación de estado de un gas ideal hipotético que relaciona la presión, el volumen, la cantidad de sustancia y la temperatura absoluta.',
      zh: '假设的理想气体的状态方程，表达了压强、体积、物质的量和绝对温度之间的关系。',
    },
    simpleExplanation: {
      en: 'Heating a sealed gas raises its pressure. Squeezing a gas into a smaller container increases its pressure if temperature stays constant.',
      bn: 'বদ্ধ পাত্রে গ্যাসকে উত্তপ্ত করলে তার চাপ বাড়ে। স্থির তাপমাত্রায় আয়তন কমালে চাপ বৃদ্ধি পায়।',
      es: 'Calentar un gas sellado aumenta su presión. Comprimir un gas reduce su volumen e incrementa la presión.',
      zh: '在密封容器中加热气体会增加其压强。在温度不变时压缩气体会使其压强增大。',
    },
    realLifeMeaning: {
      en: 'Car tires build up higher air pressure (P) during long highway trips as friction heats up (T) the air trapped inside the constant volume (V).',
      bn: 'গাড়ির টায়ারে দীর্ঘ ভ্রমণের সময় ঘর্ষণের ফলে ভেতরের বায়ুর তাপমাত্রা (T) বাড়লে চাপ (P) বৃদ্ধি পায়।',
      es: 'Los neumáticos de un automóvil aumentan su presión (P) en viajes largos porque el rozamiento eleva la temperatura (T) del aire.',
      zh: '汽车轮胎在长途行驶中，摩擦生热使内部空气温度（T）升高，从而导致胎压（P）上升。',
    },
    realLifeAnimationSteps: [
      {
        frameTitle: {
          en: '1. Heating Sealed Cylinder',
          bn: '১. বদ্ধ সিলিন্ডার উত্তপ্তকরণ',
          es: '1. Calentando Cilindro Sellado',
          zh: '1. 加热密封气缸',
        },
        description: {
          en: 'As heat is added, gas molecules speed up and collide harder against container walls, increasing Pressure (P).',
          bn: 'তাপ প্রয়োগের সাথে সাথে অনুগুলোর গতি বৃদ্ধি পায় এবং দেয়ালের সাথে জোরালো সংঘর্ষের ফলে চাপ বৃদ্ধি পায়।',
          es: 'Al añadir calor, las moléculas aceleran y chocan más fuerte contra las paredes.',
          zh: '随着加热，气体分子加速运动并更剧烈地撞击器壁，增大压强（P）。',
        },
        visualType: 'thermo_heat',
      },
      {
        frameTitle: {
          en: '2. Compressing Piston (Boyle Law)',
          bn: '২. পিস্টন সংকুচিতকরণ (বয়েলের সূত্র)',
          es: '2. Compresión de Pistón',
          zh: '2. 压缩活塞（波义耳定律）',
        },
        description: {
          en: 'Pushing the piston down halves the Volume (V), forcing molecules into half the space and doubling Pressure (P).',
          bn: 'পিস্টন নিচে ঠেলে আয়তন (V) অর্ধেক করলে অণুগুলো দ্বিগুণ ঘন হয়ে চাপ (P) দ্বিগুণ করে।',
          es: 'Empujar el pistón reduce el volumen a la mitad y duplica la presión.',
          zh: '向下压活塞使体积（V）减半，气体分子密度翻倍，压强（P）翻倍。',
        },
        visualType: 'thermo_piston',
      },
    ],
    variables: [
      {
        symbol: 'P',
        name: { en: 'Pressure', bn: 'চাপ', es: 'Presión', zh: '压强' },
        unit: 'Pa (Pascal)',
        description: {
          en: 'Force exerted per unit area by colliding gas particles',
          bn: 'গ্যাস কণাগুলোর প্রতি একক ক্ষেত্রফলে প্রযুক্ত বল',
          es: 'Fuerza ejercida por unidad de área',
          zh: '碰撞气体粒子在单位面积上施加的力',
        },
        defaultVal: 101325,
        min: 10000,
        max: 500000,
        step: 5000,
      },
      {
        symbol: 'V',
        name: { en: 'Volume', bn: 'আয়তন', es: 'Volumen', zh: '体积' },
        unit: 'm³',
        description: {
          en: 'Three-dimensional space occupied by the gas',
          bn: 'গ্যাস দ্বারা অধিকৃত ত্রিমাত্রিক স্থান',
          es: 'Espacio tridimensional ocupado por el gas',
          zh: '气体所占据的三维空间大小',
        },
        defaultVal: 0.024,
        min: 0.005,
        max: 0.1,
        step: 0.001,
      },
      {
        symbol: 'n',
        name: { en: 'Moles of Gas', bn: 'মোল সংখ্যা', es: 'Moles de Gas', zh: '物质的量' },
        unit: 'mol',
        description: {
          en: 'Amount of substance (1 mol = 6.022 × 10²³ particles)',
          bn: 'পদার্থের পরিমাণ (১ মোল = ৬.০২২ × ১০²৩ কণা)',
          es: 'Cantidad de sustancia en moles',
          zh: '物质的摩尔数量',
        },
        defaultVal: 1,
        min: 0.1,
        max: 10,
        step: 0.1,
      },
      {
        symbol: 'T',
        name: { en: 'Absolute Temperature', bn: 'পরম তাপমাত্রা', es: 'Temperatura Absoluta', zh: '绝对温度' },
        unit: 'K (Kelvin)',
        description: {
          en: 'Thermodynamic temperature measured from absolute zero (-273.15°C)',
          bn: 'পরম শূন্য তাপমাত্রা থেকে পরিমাপকৃত থার্মোডাইনামিক তাপমাত্রা',
          es: 'Temperatura termodinámica en Kelvin',
          zh: '从绝对零度开始计量的热力学温度',
        },
        defaultVal: 300,
        min: 100,
        max: 800,
        step: 10,
      },
    ],
    derivedFormulas: [
      {
        targetSymbol: 'P',
        formulaTex: 'P = \\frac{nRT}{V}',
        calculate: (i) => ((i.n ?? 1) * 8.314 * (i.T ?? 300)) / (i.V ?? 0.024),
        substitutionSteps: (i, r) => [
          {
            en: `P = (${i.n} mol × 8.314 × ${i.T} K) / ${i.V} m³`,
            bn: `P = (${i.n} মোল × ৮.৩১৪ × ${i.T} K) / ${i.V} মি³`,
            es: `P = (${i.n} mol × 8.314 × ${i.T} K) / ${i.V} m³`,
            zh: `P = (${i.n} mol × 8.314 × ${i.T} K) / ${i.V} m³`,
          },
          {
            en: `Calculated Pressure P = ${r.toFixed(1)} Pa`,
            bn: `নির্ণীত চাপ P = ${r.toFixed(1)} পাওস্কেল`,
            es: `Presión calculada P = ${r.toFixed(1)} Pa`,
            zh: `计算得出的压强 P = ${r.toFixed(1)} Pa`,
          },
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ex_gas_1',
        title: {
          en: 'Calculating Gas Pressure in a Tank',
          bn: 'ট্যাংকে গ্যাসের চাপ নির্ণয়',
          es: 'Cálculo de Presión de Gas en Tanque',
          zh: '计算储气罐中的气体压强',
        },
        question: {
          en: 'A 0.05 m³ container holds 2.0 moles of Nitrogen at 300 K. What is the pressure exerted by the gas?',
          bn: 'একটি ০.০৫ মি³ আয়তনের পাত্রে ৩০০ কেলভিন তাপমাত্রায় ২.০ মোল নাইট্রোজেন রয়েছে। গ্যাসের চাপ কত?',
          es: 'Un recipiente de 0.05 m³ contiene 2.0 moles de nitrógeno a 300 K. ¿Cuál es la presión?',
          zh: '一个 0.05 m³ 的容器在 300 K 下装有 2.0 摩尔氮气。气体施加的压强是多少？',
        },
        given: { V: 0.05, n: 2.0, T: 300 },
        steps: [
          {
            en: 'Formula: P = nRT / V (where R = 8.314 J/mol·K)',
            bn: 'সূত্র: P = nRT / V (যেখানে R = ৮.৩১৪)',
            es: 'Fórmula: P = nRT / V',
            zh: '公式: P = nRT / V',
          },
          {
            en: 'P = (2.0 × 8.314 × 300) / 0.05 = 99,768 Pa',
            bn: 'P = (২.০ × ৮.৩১৪ × ৩০০) / ০.০৫ = ৯৯,৭৬৮ পাওস্কেল',
            es: 'P = (2.0 × 8.314 × 300) / 0.05 = 99,768 Pa',
            zh: 'P = (2.0 × 8.314 × 300) / 0.05 = 99,768 Pa',
          },
        ],
        answer: '99768.00',
        unit: 'Pa',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_gas_1',
        question: {
          en: 'If temperature T is kept constant while gas volume V is doubled, what happens to pressure P?',
          bn: 'তাপমাত্রা T স্থির রেখে আয়তন V দ্বিগুণ করা হলে চাপ P এর মান কেমন হবে?',
          es: 'Si T se mantiene constante y el volumen V se duplica, ¿qué le sucede a la presión P?',
          zh: '在温度 T 保持不变的情况下，如果气体体积 V 翻倍，压强 P 会发生什么变化？',
        },
        options: [
          { en: 'Halves (1/2 P)', bn: 'অর্ধেক হয় (১/২ P)', es: 'Se reduce a la mitad', zh: '减半 (1/2 P)' },
          { en: 'Doubles (2x P)', bn: 'দ্বিগুণ হয় (২x P)', es: 'Se duplica', zh: '翻倍 (2x P)' },
          { en: 'Quadruples (4x P)', bn: 'চারগুণ হয় (৪x P)', es: 'Se cuadruplica', zh: '变为 4 倍' },
          { en: 'Remains unchanged', bn: 'একই থাকে', es: 'Permanece igual', zh: '保持不变' },
        ],
        correctIndex: 0,
        solution: {
          en: 'By Boyle Law (P₁V₁ = P₂V₂ at constant T), doubling V cuts P in half.',
          bn: 'বয়েলের সূত্রানুসারে (স্থির তাপমাত্রায় P₁V₁ = P₂V₂), আয়তন V দ্বিগুণ করলে চাপ P অর্ধেক হয়ে যায়।',
          es: 'Por la Ley de Boyle, duplicar V reduce P a la mitad.',
          zh: '根据波义耳定律（温度不变时 P₁V₁ = P₂V₂），体积 V 翻倍会导致压强 P 减半。',
        },
      },
    ],
    simulationType: 'ideal_gas',
    graphConfig: {
      title: {
        en: 'Pressure vs Volume (Boyle Isotherm at T = 300 K)',
        bn: 'চাপ বনাম আয়তন (সমোষ্ণ রেখা T = ৩০০ K)',
        es: 'Presión vs Volumen (Isoterma)',
        zh: '压强 vs 体积（T = 300 K 恒温线）',
      },
      xAxisLabel: { en: 'Volume', bn: 'আয়তন', es: 'Volumen', zh: '体积' },
      xAxisUnit: 'm³',
      yAxisLabel: { en: 'Pressure', bn: 'চাপ', es: 'Presión', zh: '压强' },
      yAxisUnit: 'kPa',
      generatePoints: ({ n = 1, T = 300 }) => {
        const points = [];
        for (let vol = 0.01; vol <= 0.1; vol += 0.005) {
          const press = (n * 8.314 * T) / vol;
          points.push({ x: Number(vol.toFixed(3)), y: Number((press / 1000).toFixed(1)) });
        }
        return points;
      },
    },
    relatedIds: ['first_law_thermodynamics', 'carnot_efficiency'],
  },

  // 2. THERMODYNAMICS: First Law of Thermodynamics
  {
    id: 'first_law_thermodynamics',
    categoryId: 'thermodynamics',
    difficulty: 'advanced',
    tags: ['Thermodynamics', 'Heat', 'Internal Energy', 'Work', 'Conservation'],
    title: {
      en: 'First Law of Thermodynamics',
      bn: 'তাপগতিবিদ্যার প্রথম সূত্র',
      es: 'Primera Ley de la Termodinámica',
      zh: '热力学第一定律',
    },
    formulaTex: '\\Delta U = Q - W',
    definition: {
      en: 'Energy cannot be created or destroyed; the change in internal energy of a system equals heat added minus work done by the system.',
      bn: 'শক্তি সৃষ্টি বা ধ্বংস করা যায় না; কোনো সিস্টেমের অভ্যন্তরীণ শক্তির পরিবর্তন প্রযুক্ত তাপ এবং সিস্টেম দ্বারা সম্পাদিত কাজের পার্থক্যের সমান।',
      es: 'La energía no se crea ni se destruye; el cambio en la energía interna de un sistema es igual al calor añadido menos el trabajo realizado.',
      zh: '能量既不能被创造，也不能被毁灭；系统内能的变化等于系统吸收的热量减去系统对外界所作的功。',
    },
    simpleExplanation: {
      en: 'Adding heat to a gas expands it (doing work) and makes its temperature rise (increasing internal energy).',
      bn: 'গ্যাসে তাপ দিলে তা প্রসারিত হয় (কাজ করে) এবং তাপমাত্রা বৃদ্ধি পায় (অভ্যন্তরীণ শক্তি বাড়ায়)।',
      es: 'Añadir calor a un gas lo expande (hace trabajo) y eleva su temperatura (aumenta energía interna).',
      zh: '给气体加热会使其膨胀（做功）并使其温度升高（增加内能）。',
    },
    realLifeMeaning: {
      en: 'A steam engine turns heat energy Q from burning coal into mechanical work W to push train wheels, while waste heat raises engine internal energy ΔU.',
      bn: 'স্টিম ইঞ্জিন কয়লা পোড়ানো তাপ Q কে যান্ত্রিক কাজ W এ রূপান্তরিত করে ট্রেন চালায়।',
      es: 'Un motor de vapor transforma el calor Q del carbón en trabajo mecánico W para mover ruedas.',
      zh: '蒸汽机将燃烧煤炭释放的热能 Q 转化为机械功 W 推动火车轮子。',
    },
    realLifeAnimationSteps: [
      {
        frameTitle: {
          en: '1. Heat Absorption Q',
          bn: '১. তাপ শোষণ Q',
          es: '1. Absorción de Calor Q',
          zh: '1. 吸收热量 Q',
        },
        description: {
          en: 'Heat Q enters the gas cylinder, raising molecular kinetic energy ΔU.',
          bn: 'তাপ Q সিলিন্ডারে প্রবেশ করে অণুগুলোর গতিশক্তি ΔU বৃদ্ধি করে।',
          es: 'El calor Q ingresa al gas aumentando la energía cinética interna ΔU.',
          zh: '热量 Q 进入气缸，提升分子动能 ΔU。',
        },
        visualType: 'thermo_heat_in',
      },
      {
        frameTitle: {
          en: '2. Piston Expansion Work W',
          bn: '২. পিস্টন সম্প্রসারণ কাজ W',
          es: '2. Trabajo de Expansión W',
          zh: '2. 活塞膨胀做功 W',
        },
        description: {
          en: 'Gas expands pushing the piston upward, doing Mechanical Work W on surroundings.',
          bn: 'গ্যাস প্রসারিত হয়ে পিস্টনকে ওপরে ঠেলে বাহ্যিক কাজ W সম্পাদন করে।',
          es: 'El gas se expande empujando el pistón hacia arriba y realiza trabajo W.',
          zh: '气体膨胀推动活塞向上，对外界做机械功 W。',
        },
        visualType: 'thermo_expansion',
      },
    ],
    variables: [
      {
        symbol: 'ΔU',
        name: { en: 'Change in Internal Energy', bn: 'অভ্যন্তরীণ শক্তির পরিবর্তন', es: 'Cambio de Energía Interna', zh: '内能变化量' },
        unit: 'J (Joule)',
        description: {
          en: 'Net change in microscopic kinetic and potential energies of gas molecules',
          bn: 'গ্যাস অণুগুলোর আণুবীক্ষণিক শক্তি পরিবর্তন',
          es: 'Cambio neto en la energía cinética y potencial microscópica',
          zh: '气体分子微观动能和势能的净变化',
        },
        defaultVal: 500,
        min: -2000,
        max: 5000,
        step: 50,
      },
      {
        symbol: 'Q',
        name: { en: 'Heat Added to System', bn: 'সরবরাহকৃত তাপশক্তি', es: 'Calor Añadido', zh: '吸收的热量' },
        unit: 'J (Joule)',
        description: {
          en: 'Thermal energy transferred into the system from surroundings',
          bn: 'পরিবেশ থেকে সিস্টেমে স্থানান্তরিত তাপশক্তি',
          es: 'Energía térmica transferida al sistema',
          zh: '从外界传入系统的热能',
        },
        defaultVal: 1200,
        min: 0,
        max: 10000,
        step: 100,
      },
      {
        symbol: 'W',
        name: { en: 'Work Done by System', bn: 'সিস্টেম দ্বারা সম্পাদিত কাজ', es: 'Trabajo Realizado', zh: '系统对外做的功' },
        unit: 'J (Joule)',
        description: {
          en: 'Mechanical work done by expanding gas against external pressure',
          bn: 'বাহ্যিক চাপের বিরুদ্ধে প্রসারিত গ্যাস দ্বারা সম্পন্ন কাজ',
          es: 'Trabajo mecánico realizado por el gas en expansión',
          zh: '膨胀气体对抗外压所做的机械功',
        },
        defaultVal: 700,
        min: 0,
        max: 8000,
        step: 50,
      },
    ],
    derivedFormulas: [
      {
        targetSymbol: 'ΔU',
        formulaTex: '\\Delta U = Q - W',
        calculate: (i) => (i.Q ?? 1200) - (i.W ?? 700),
        substitutionSteps: (i, r) => [
          {
            en: `ΔU = ${i.Q} J - ${i.W} J`,
            bn: `ΔU = ${i.Q} জুল - ${i.W} জুল`,
            es: `ΔU = ${i.Q} J - ${i.W} J`,
            zh: `ΔU = ${i.Q} J - ${i.W} J`,
          },
          {
            en: `Internal Energy Change ΔU = ${r.toFixed(0)} J`,
            bn: `অভ্যন্তরীণ শক্তি পরিবর্তন ΔU = ${r.toFixed(0)} জুল`,
            es: `Cambio de energía interna ΔU = ${r.toFixed(0)} J`,
            zh: `内能变化量 ΔU = ${r.toFixed(0)} J`,
          },
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ex_first_law_1',
        title: {
          en: 'Calculating Internal Energy Rise in Engine',
          bn: 'ইঞ্জিনে অভ্যন্তরীণ শক্তি বৃদ্ধি নির্ণয়',
          es: 'Cálculo de Aumento de Energía Interna',
          zh: '计算发动机内能增量',
        },
        question: {
          en: 'A gas absorbs 2500 J of heat energy while expanding and doing 1800 J of work on a piston. Find ΔU.',
          bn: 'একটি গ্যাস ২৫০০ জুল তাপ শোষণ করে প্রসারিত হয় এবং পিস্টনের ওপর ১৮০০ জুল কাজ করে। ΔU নির্ণয় করো।',
          es: 'Un gas absorbe 2500 J de calor mientras realiza 1800 J de trabajo. Hallar ΔU.',
          zh: '某气体吸收了 2500 J 的热量，同时膨胀对活塞做了 1800 J 的功。求 ΔU。',
        },
        given: { Q: 2500, W: 1800 },
        steps: [
          {
            en: 'Formula: ΔU = Q - W',
            bn: 'সূত্র: ΔU = Q - W',
            es: 'Fórmula: ΔU = Q - W',
            zh: '公式: ΔU = Q - W',
          },
          {
            en: 'ΔU = 2500 J - 1800 J = 700 J',
            bn: 'ΔU = ২৫০০ - ১৮০০ = ৭০০ জুল',
            es: 'ΔU = 2500 J - 1800 J = 700 J',
            zh: 'ΔU = 2500 J - 1800 J = 700 J',
          },
        ],
        answer: '700.00',
        unit: 'J',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_first_law_1',
        question: {
          en: 'In an adiabatic process where no heat enters or leaves (Q = 0), what happens to ΔU when work W is done BY the system?',
          bn: 'তাপরোধী (রুদ্ধতাপীয়) প্রক্রিয়ায় (Q = 0) সিস্টেম কর্তৃক কাজ W করা হলে অভ্যন্তরীণ শক্তি ΔU কেমন হবে?',
          es: 'En un proceso adiabático (Q = 0), ¿qué le sucede a ΔU cuando el sistema realiza trabajo W?',
          zh: '在没有热量进出的绝热过程（Q = 0）中，当系统对外做功 W 时，ΔU 会发生什么变化？',
        },
        options: [
          { en: 'Decreases (ΔU = -W)', bn: 'হ্রাস পায় (ΔU = -W)', es: 'Disminuye (ΔU = -W)', zh: '减少 (ΔU = -W)' },
          { en: 'Increases (ΔU = +W)', bn: 'বৃদ্ধি পায় (ΔU = +W)', es: 'Aumenta (ΔU = +W)', zh: '增加 (ΔU = +W)' },
          { en: 'Remains zero', bn: 'শূন্য থাকে', es: 'Permanece cero', zh: '保持为零' },
          { en: 'Becomes infinite', bn: 'অসীম হয়ে যায়', es: 'Se vuelve infinito', zh: '变为无穷大' },
        ],
        correctIndex: 0,
        solution: {
          en: 'With Q = 0, ΔU = 0 - W = -W. Doing work expands energy reserves, lowering internal energy.',
          bn: 'যেহেতু Q = 0, তাই ΔU = -W। কাজ সম্পাদনের ফলে অভ্যন্তরীণ শক্তি হ্রাস পায়।',
          es: 'Como Q = 0, ΔU = -W. Realizar trabajo consume energía interna.',
          zh: '因为 Q = 0，所以 ΔU = 0 - W = -W。对外做功会消耗储存的内能，使其降低。',
        },
      },
    ],
    simulationType: 'thermo_first_law',
    graphConfig: {
      title: {
        en: 'Internal Energy ΔU vs Heat Q (for fixed Work W = 500 J)',
        bn: 'অভ্যন্তরীণ শক্তি ΔU বনাম তাপ Q (স্থির কাজ W = ৫০০ জুল)',
        es: 'Energía Interna ΔU vs Calor Q',
        zh: '内能 ΔU vs 热量 Q（恒定功 W = 500 J）',
      },
      xAxisLabel: { en: 'Heat Added Q', bn: 'সরবরাহকৃত তাপ Q', es: 'Calor Q', zh: '吸收热量 Q' },
      xAxisUnit: 'J',
      yAxisLabel: { en: 'Internal Energy Change ΔU', bn: 'অভ্যন্তরীণ শক্তি পরিবর্তন ΔU', es: 'ΔU', zh: '内能变化 ΔU' },
      yAxisUnit: 'J',
      generatePoints: ({ W = 500 }) => {
        const points = [];
        for (let q = 0; q <= 3000; q += 200) {
          points.push({ x: q, y: q - W });
        }
        return points;
      },
    },
    relatedIds: ['ideal_gas_law', 'carnot_efficiency'],
  },

  // 3. FLUID DYNAMICS: Bernoulli's Equation
  {
    id: 'bernoulli_equation',
    categoryId: 'fluids',
    difficulty: 'advanced',
    tags: ['Fluid Dynamics', 'Bernoulli', 'Pressure', 'Fluid Flow', 'Hydrodynamics'],
    title: {
      en: "Bernoulli's Principle",
      bn: 'বারনৌলির নীতি',
      es: 'Principio de Bernoulli',
      zh: '伯努利原理',
    },
    formulaTex: 'P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{constant}',
    definition: {
      en: 'In a stream of moving fluid, an increase in fluid speed occurs simultaneously with a decrease in static pressure or fluid potential energy.',
      bn: 'প্রবাহী পদার্থের গতিবেগ বৃদ্ধি পেলে তার স্থৈতিক চাপ বা বিভব শক্তি হ্রাস পায়।',
      es: 'En un fluido en movimiento, un aumento de velocidad ocurre simultáneamente con una disminución de la presión estática.',
      zh: '在稳恒流动的流体中，流速越快的地方，静压强或势能越低。',
    },
    simpleExplanation: {
      en: 'Fast-flowing air or water exerts less sideways pressure than slow-moving fluid.',
      bn: 'দ্রুত প্রবাহিত বাতাস বা পানি ধীরগতির প্রবাহীর চেয়ে কম পার্শ্বচাপ প্রয়োগ করে।',
      es: 'El aire o agua a alta velocidad ejerce menos presión lateral que el fluido lento.',
      zh: '快速流动的空气或水比慢速流动的流体施加更小的侧向压强。',
    },
    realLifeMeaning: {
      en: 'Airplane wings generate lift because air travels faster over the curved upper wing surface, dropping upper pressure below the lower wing pressure.',
      bn: 'উড়োজাহাজের ডানার ওপর দিয়ে বাতাস দ্রুত প্রবাহিত হলে ডানার ওপরে কম চাপ তৈরি হয় যা উড়োজাহাজকে ওপরে তোলে।',
      es: 'Las alas de avión generan sustentación porque el aire fluye más rápido arriba, reduciendo la presión superior.',
      zh: '飞机机翼能产生升力，是因为空气经过弧形上翼面时流速更快，导致上方压强低于下方压强。',
    },
    realLifeAnimationSteps: [
      {
        frameTitle: {
          en: '1. Airflow Over Airplane Wing',
          bn: '১. ডানার ওপর দিয়ে বাতাস প্রবাহ',
          es: '1. Flujo de Aire sobre el Ala',
          zh: '1. 气流通过飞机机翼',
        },
        description: {
          en: 'Top air speeds up over curved profile; Pressure drops (P_top < P_bottom) creating upward Lift.',
          bn: 'ডানার ওপরে বাতাসের গতি বাড়ে; চাপ কমে যাওয়ায় উর্ধ্বমুখী লিফট বল তৈরি হয়।',
          es: 'El aire superior se acelera; cae la presión creando fuerza de sustentación hacia arriba.',
          zh: '上表面空气在弯曲轮廓上加速，压强下降（P_上 < P_下），产生向上的升力。',
        },
        visualType: 'wing_lift',
      },
      {
        frameTitle: {
          en: '2. Venturi Tube Constriction',
          bn: '২. ভেনঞ্চুরি টিউব সংকোচন',
          es: '2. Estrechamiento en Tubo Venturi',
          zh: '2. 文丘里管收缩段',
        },
        description: {
          en: 'Fluid squeezes through narrow neck, accelerating speed v2 while pressure P2 drops.',
          bn: 'সংকীর্ণ নল দিয়ে যাওয়ার সময় প্রবাহীর বেগ v2 বাড়ে এবং চাপ P2 কমে যায়।',
          es: 'El fluido acelera en el cuello estrecho v2 mientras la presión P2 disminuye.',
          zh: '流体通过狭窄颈部时加快流速 v2，而压强 P2 降低。',
        },
        visualType: 'venturi_pipe',
      },
    ],
    variables: [
      {
        symbol: 'P_1',
        name: { en: 'Inlet Static Pressure', bn: 'প্রবেশপথের চাপ', es: 'Presión de Entrada', zh: '进口静压强' },
        unit: 'Pa',
        description: {
          en: 'Static fluid pressure in wider section of pipe',
          bn: 'প্রশস্ত অংশে প্রবাহীর স্থৈতিক চাপ',
          es: 'Presión estática en sección ancha del tubo',
          zh: '管道较宽段的流体静压强',
        },
        defaultVal: 101325,
        min: 10000,
        max: 300000,
        step: 5000,
      },
      {
        symbol: 'ρ',
        name: { en: 'Fluid Density', bn: 'প্রবাহীর ঘনত্ব', es: 'Densidad del Fluido', zh: '流体密度' },
        unit: 'kg/m³',
        description: {
          en: 'Mass per unit volume of fluid (Water = 1000, Air = 1.225)',
          bn: 'প্রবাহীর প্রতি একক আয়তনের ভর',
          es: 'Masa por unidad de volumen',
          zh: '单位体积流体的质量',
        },
        defaultVal: 1000,
        min: 1,
        max: 13600,
        step: 10,
      },
      {
        symbol: 'v_1',
        name: { en: 'Inlet Fluid Speed', bn: 'প্রবেশপথের বেগ', es: 'Velocidad de Entrada', zh: '进口流速' },
        unit: 'm/s',
        description: {
          en: 'Initial flow speed of fluid before constriction',
          bn: 'সংকোচনের পূর্বে প্রবাহীর প্রাথমিক বেগ',
          es: 'Velocidad inicial del flujo',
          zh: '收缩段前的初始流速',
        },
        defaultVal: 2,
        min: 0.1,
        max: 50,
        step: 0.5,
      },
      {
        symbol: 'v_2',
        name: { en: 'Constricted Speed', bn: 'সংকীর্ণ অংশের বেগ', es: 'Velocidad Estrecha', zh: '收缩段流速' },
        unit: 'm/s',
        description: {
          en: 'Higher flow speed inside constricted narrow section',
          bn: 'সংকীর্ণ অংশে প্রবাহীর উচ্চ বেগ',
          es: 'Velocidad más alta en la sección estrecha',
          zh: '狭窄收缩段内部更高的流速',
        },
        defaultVal: 5,
        min: 0.1,
        max: 100,
        step: 0.5,
      },
    ],
    derivedFormulas: [
      {
        targetSymbol: 'P_2',
        formulaTex: 'P_2 = P_1 + \\frac{1}{2}\\rho (v_1^2 - v_2^2)',
        calculate: (i) => (i.P_1 ?? 101325) + 0.5 * (i.ρ ?? 1000) * (Math.pow(i.v_1 ?? 2, 2) - Math.pow(i.v_2 ?? 5, 2)),
        substitutionSteps: (i, r) => [
          {
            en: `P_2 = ${i.P_1} + 0.5 × ${i.ρ} × (${i.v_1}² - ${i.v_2}²)`,
            bn: `P_2 = ${i.P_1} + ০.৫ × ${i.ρ} × (${i.v_1}² - ${i.v_2}²)`,
            es: `P_2 = ${i.P_1} + 0.5 × ${i.ρ} × (${i.v_1}² - ${i.v_2}²)`,
            zh: `P_2 = ${i.P_1} + 0.5 × ${i.ρ} × (${i.v_1}² - ${i.v_2}²)`,
          },
          {
            en: `Constricted Pressure P_2 = ${r.toFixed(0)} Pa`,
            bn: `সংকীর্ণ অংশের চাপ P_2 = ${r.toFixed(0)} পাওস্কেল`,
            es: `Presión estrecha P_2 = ${r.toFixed(0)} Pa`,
            zh: `收缩段压强 P_2 = ${r.toFixed(0)} Pa`,
          },
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ex_bernoulli_1',
        title: {
          en: 'Water Pressure Drop in Pipe Neck',
          bn: 'পাইপের সংকীর্ণ অংশে পানির চাপ হ্রাস',
          es: 'Caída de Presión en Cuello de Tubo',
          zh: '管道颈部水压下降',
        },
        question: {
          en: 'Water (ρ = 1000 kg/m³) flows at v1 = 2 m/s with P1 = 150 kPa. In a neck where speed increases to v2 = 6 m/s, find P2.',
          bn: 'পানি (ρ = ১০০০০ কেজি/মি³) v1 = ২ মি/সে বেগে এবং P1 = ১৫০ কিপাওস্কেল চাপে প্রবাহিত হয়। সংকীর্ণ অংশে বেগ v2 = ৬ মি/সে হলে P2 নির্ণয় করো।',
          es: 'Agua fluye a v1 = 2 m/s con P1 = 150 kPa. Si en un cuello la velocidad sube a v2 = 6 m/s, hallar P2.',
          zh: '水 (ρ = 1000 kg/m³) 以 v1 = 2 m/s 和 P1 = 150 kPa 流动。在流速增至 v2 = 6 m/s 的颈部，求 P2。',
        },
        given: { P_1: 150000, ρ: 1000, v_1: 2, v_2: 6 },
        steps: [
          {
            en: 'Formula: P2 = P1 + 0.5 ρ (v1² - v2²)',
            bn: 'সূত্র: P2 = P1 + ০.৫ ρ (v1² - v2²)',
            es: 'Fórmula: P2 = P1 + 0.5 ρ (v1² - v2²)',
            zh: '公式: P2 = P1 + 0.5 ρ (v1² - v2²)',
          },
          {
            en: 'P2 = 150,000 + 0.5 × 1000 × (4 - 36) = 150,000 - 16,000 = 134,000 Pa',
            bn: 'P2 = ১৫০,০০০ + ০.৫ × ১০০০০ × (৪ - ৩৬) = ১৩৪,০০০ পাওস্কেল',
            es: 'P2 = 150,000 - 16,000 = 134,000 Pa',
            zh: 'P2 = 150,000 - 16,000 = 134,000 Pa',
          },
        ],
        answer: '134000.00',
        unit: 'Pa',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_bernoulli_1',
        question: {
          en: 'Why do two parallel ships sailing close together risk colliding laterally?',
          bn: 'দুটি পাশাপাশি চালিত জাহাজ কাছাকাছি এলে তাদের মধ্যে সংঘর্ষের ঝুঁকি তৈরি হয় কেন?',
          es: '¿Por qué dos barcos navegando cerca en paralelo corren riesgo de colisionar lateralmente?',
          zh: '为什么两艘平行并排航行的船只距离太近时有侧向相撞的危险？',
        },
        options: [
          { en: 'Water speeds up between them, lowering water pressure', bn: 'মাঝের পানি দ্রুত প্রবাহিত হওয়ায় চাপ কমে যায়', es: 'El agua acelera entre ellos reduciendo la presión', zh: '船只之间的水流加速导致局部水压降低' },
          { en: 'Water slows down between them, raising water pressure', bn: 'পানি ধীর হওয়ায় চাপ বাড়ে', es: 'El agua se frena aumentando la presión', zh: '船只之间的水流减慢导致水压升高' },
          { en: 'Magnetic forces attract the steel hulls', bn: 'চুম্বক বলের আকর্ষণ', es: 'Atracción magnética', zh: '磁力吸引钢制船体' },
          { en: 'Gravitational attraction between ships', bn: 'মহাকর্ষ বলের আকর্ষণ', es: 'Atracción gravitatoria', zh: '船只之间的万有引力' },
        ],
        correctIndex: 0,
        solution: {
          en: 'Squeezing water between hulls increases speed v. By Bernoulli, lower internal pressure pulls ships together.',
          bn: 'মাঝখানের সংকীর্ণ স্থানে পানি দ্রুত চললে বারনৌলির নীতি অনুযায়ী চাপ কমে জাহাজ দুটোকে কাছে টেনে আনে।',
          es: 'El agua acelerada entre cascos reduce la presión lateral empujando los barcos hacia el centro.',
          zh: '挤压在船体之间的水流速度 v 增大。根据伯努利原理，较小的内侧水压会把两船推向彼此。',
        },
      },
    ],
    simulationType: 'bernoulli_flow',
    graphConfig: {
      title: {
        en: 'Pressure P2 vs Constricted Speed v2 (P1 = 150 kPa, v1 = 2 m/s)',
        bn: 'চাপ P2 বনাম গতিবেগ v2',
        es: 'Presión P2 vs Velocidad v2',
        zh: '压强 P2 vs 流速 v2',
      },
      xAxisLabel: { en: 'Constricted Speed v2', bn: 'সংকীর্ণ অংশের বেগ v2', es: 'Velocidad v2', zh: '收缩段流速 v2' },
      xAxisUnit: 'm/s',
      yAxisLabel: { en: 'Pressure P2', bn: 'চাপ P2', es: 'Presión P2', zh: '压强 P2' },
      yAxisUnit: 'kPa',
      generatePoints: ({ P_1 = 150000, ρ = 1000, v_1 = 2 }) => {
        const points = [];
        for (let v2 = 2; v2 <= 15; v2 += 1) {
          const p2 = P_1 + 0.5 * ρ * (v_1 * v_1 - v2 * v2);
          points.push({ x: v2, y: Number((p2 / 1000).toFixed(1)) });
        }
        return points;
      },
    },
    relatedIds: ['continuity_equation', 'archimedes_principle'],
  },

  // 4. WAVE OPTICS: Young's Double-Slit Experiment
  {
    id: 'young_double_slit',
    categoryId: 'wave_optics',
    difficulty: 'advanced',
    tags: ['Wave Optics & Waves', 'Optics', 'Interference', 'Lasers', 'Light'],
    title: {
      en: "Young's Double-Slit Interference",
      bn: 'ইয়ংয়ের দ্বি-চির ব্যতিচার পরীক্ষা',
      es: 'Interferencia de Doble Rendija de Young',
      zh: '杨氏双缝干涉实验',
    },
    formulaTex: '\\Delta y = \\frac{\\lambda L}{d}',
    definition: {
      en: 'Light waves passing through two narrow parallel slits overlap and interfere, creating an alternating pattern of bright and dark fringes on a distant screen.',
      bn: 'দুটি পাশাপাশি সংকীর্ণ চির দিয়ে আলো অতিক্রম করলে তাদের উপরিপাতনের ফলে পর্দায় পর্যায়ক্রমিক উজ্জ্বল ও অন্ধকার ডোরার ব্যতিচার পট্টি তৈরি হয়।',
      es: 'Ondas de luz que pasan por dos rendijas estrechas se superponen e interfieren, creando franjas brillantes y oscuras.',
      zh: '光波穿过两个狭窄的平行双缝后发生叠加与干涉，在远处屏幕上形成明暗相间的干涉条纹。',
    },
    simpleExplanation: {
      en: 'Where wave crests meet crests, they add up into bright light. Where crests meet troughs, they cancel into darkness.',
      bn: 'যেখানে তরঙ্গের চূড়া অন্য চূড়ার সাথে মেলে সেখানে উজ্জ্বল আলো সৃষ্টি হয়; চূড়া ও খাঁজ মিললে আলো নিভে অন্ধকার তৈরি হয়।',
      es: 'Donde las crestas coinciden, se suman creando luz brillante; donde coincide cresta con valle, se anulan.',
      zh: '当波峰与波峰相遇时，叠加形成明条纹；当波峰与波谷相遇时，相互抵消形成暗条纹。',
    },
    realLifeMeaning: {
      en: 'Young double-slit interference conclusively proved the wave nature of light, enabling modern laser optics, anti-reflective coatings, and optical sensors.',
      bn: 'এই পরীক্ষা আলোর তরঙ্গ ধর্ম নিশ্চিত প্রমাণিত করে আধুনিক লেজার প্রযুক্তি ও অ্যান্টি-রিফ্লেক্টিভ কোটিং উদ্ভাবন করে।',
      es: 'Demostró definitivamente la naturaleza ondulatoria de la luz, permitiendo láseres y recubrimientos ópticos.',
      zh: '确凿证明了光的波动本质，为现代激光技术、增透膜和光学传感器奠定了基础。',
    },
    realLifeAnimationSteps: [
      {
        frameTitle: {
          en: '1. Coherent Laser Passing Slits',
          bn: '১. সুসংগত লেজার তরঙ্গ চির অতিক্রম',
          es: '1. Láser Coherente pasando Rendijas',
          zh: '1. 相干激光穿过双缝',
        },
        description: {
          en: 'Laser light diffracts through slit 1 and 2, spreading out as two overlapping semicircular wave fronts.',
          bn: 'লেজার আলো চির ১ ও ২ দিয়ে ব্যবর্তিত হয়ে অর্ধবৃত্তাকার তরঙ্গমুখ তৈরি করে ছড়িয়ে পড়ে।',
          es: 'La luz láser se difracta en dos frentes de onda semicirculares superpuestos.',
          zh: '激光穿过狭缝1和2发生衍射，作为两个重叠的半圆形波前向外扩散。',
        },
        visualType: 'double_slit_wave',
      },
      {
        frameTitle: {
          en: '2. Fringe Pattern on Screen',
          bn: '২. পর্দায় ডোরা পট্টি',
          es: '2. Patrón de Franjas en Pantalla',
          zh: '2. 屏幕上的干涉条纹',
        },
        description: {
          en: 'Constructive interference forms bright red fringes; destructive interference creates dark gaps.',
          bn: 'গঠনমূলক ব্যতিচারে উজ্জ্বল লাল ডোরার সৃষ্টি হয় এবং ধ্বংসাত্মক ব্যতিচারে অন্ধকার ফাঁক তৈরি হয়।',
          es: 'Interferencia constructiva genera franjas rojas; la destructiva genera vacíos oscuros.',
          zh: '相长干涉形成明亮的红条纹；相消干涉形成暗纹间隙。',
        },
        visualType: 'fringe_pattern',
      },
    ],
    variables: [
      {
        symbol: 'λ',
        name: { en: 'Light Wavelength', bn: 'আলোর তরঙ্গদৈর্ঘ্য', es: 'Longitud de Onda', zh: '光波波长' },
        unit: 'nm',
        description: {
          en: 'Wavelength of laser light in nanometers (Red = 650 nm, Green = 532 nm)',
          bn: 'লেজার আলোর তরঙ্গদৈর্ঘ্য (লাল = ৬৫০ ন্যানোমিটার)',
          es: 'Longitud de onda de luz en nanómetros',
          zh: '激光的波长，单位纳摩尔（红光 = 650 nm）',
        },
        defaultVal: 650,
        min: 400,
        max: 750,
        step: 10,
      },
      {
        symbol: 'L',
        name: { en: 'Distance to Screen', bn: 'পর্দার দূরত্ব', es: 'Distancia a Pantalla', zh: '双缝到屏的距离' },
        unit: 'm',
        description: {
          en: 'Distance from double slit barrier to viewing screen',
          bn: 'চির থেকে দেখার পর্দার দূরত্ব',
          es: 'Distancia desde rendijas hasta la pantalla',
          zh: '从双缝障板到观察屏幕的距离',
        },
        defaultVal: 1.5,
        min: 0.5,
        max: 5.0,
        step: 0.1,
      },
      {
        symbol: 'd',
        name: { en: 'Slit Separation', bn: 'চিরদ্বয়ের ব্যবধান', es: 'Separación de Rendijas', zh: '双缝间距' },
        unit: 'mm',
        description: {
          en: 'Center-to-center distance between two parallel slits',
          bn: 'দুটি সমান্তরাল চিরের মধ্যবর্তী দূরত্ব',
          es: 'Distancia entre centros de ambas rendijas',
          zh: '两条平行狭缝之间的中心距离',
        },
        defaultVal: 0.25,
        min: 0.05,
        max: 1.0,
        step: 0.05,
      },
    ],
    derivedFormulas: [
      {
        targetSymbol: 'Δy',
        formulaTex: '\\Delta y = \\frac{\\lambda L}{d}',
        calculate: (i) => (((i.λ ?? 650) * 1e-9 * (i.L ?? 1.5)) / ((i.d ?? 0.25) * 1e-3)) * 1e3,
        substitutionSteps: (i, r) => [
          {
            en: `Δy = (${i.λ} nm × 1.5 m) / ${i.d} mm`,
            bn: `Δy = (${i.λ} nm × ১.৫ m) / ${i.d} mm`,
            es: `Δy = (${i.λ} nm × 1.5 m) / ${i.d} mm`,
            zh: `Δy = (${i.λ} nm × 1.5 m) / ${i.d} mm`,
          },
          {
            en: `Fringe Width Δy = ${r.toFixed(3)} mm`,
            bn: `ডোরার প্রস্থ Δy = ${r.toFixed(3)} মিমি`,
            es: `Ancho de franja Δy = ${r.toFixed(3)} mm`,
            zh: `干涉条纹宽度 Δy = ${r.toFixed(3)} mm`,
          },
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ex_young_1',
        title: {
          en: 'Calculating Fringe Width with Red Laser',
          bn: 'লাল লেজারের ডোরা প্রস্থ নির্ণয়',
          es: 'Cálculo de Ancho de Franja con Láser Rojo',
          zh: '计算红光激光干涉条纹宽度',
        },
        question: {
          en: 'Red laser light (λ = 650 nm) shines on slits separated by d = 0.2 mm. Screen is L = 2.0 m away. Calculate fringe width Δy.',
          bn: 'লাল লেজার আলো (λ = ৬৫০ ন্যানোমিটার) d = ০.২ মিমি ব্যবধানে দুটি চিরে পড়ে। পর্দা L = ২.০ মিটার দূরে থাকলে ডোরার প্রস্থ Δy কত?',
          es: 'Luz láser (λ = 650 nm) pasa por rendijas d = 0.2 mm. La pantalla está a L = 2.0 m. Hallar Δy.',
          zh: '红光激光（λ = 650 nm）照射双缝，双缝间距 d = 0.2 mm，屏幕距离 L = 2.0 m。计算条纹宽度 Δy。',
        },
        given: { λ: 650, L: 2.0, d: 0.2 },
        steps: [
          {
            en: 'Convert: λ = 650 × 10⁻⁹ m, d = 0.2 × 10⁻³ m',
            bn: 'একক রূপান্তর: λ = ৬৫০ × ১০⁻⁹ মি, d = ০.২ × ১০⁻³ মি',
            es: 'Convertir: λ = 650 × 10⁻⁹ m, d = 0.2 × 10⁻³ m',
            zh: '单位换算: λ = 650 × 10⁻⁹ m, d = 0.2 × 10⁻³ m',
          },
          {
            en: 'Δy = (650 × 10⁻⁹ × 2.0) / (0.2 × 10⁻³) = 0.0065 m = 6.5 mm',
            bn: 'Δy = (৬৫০ × ১০⁻⁹ × ২.০) / (০.২ × ১০⁻³) = ০.০০৬৫ মি = ৬.৫ মিমি',
            es: 'Δy = (650 × 10⁻⁹ × 2.0) / (0.2 × 10⁻³) = 6.5 mm',
            zh: 'Δy = (650 × 10⁻⁹ × 2.0) / (0.2 × 10⁻³) = 6.5 mm',
          },
        ],
        answer: '6.50',
        unit: 'mm',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_young_1',
        question: {
          en: 'If you switch from red laser (650 nm) to blue laser (450 nm) keeping L and d constant, what happens to fringe width Δy?',
          bn: 'লাল লেজারের (৬৫০ nm) পরিবর্তে নীল লেজার (৪৫০ nm) ব্যবহার করলে ডোরার প্রস্থ Δy কেমন হবে?',
          es: 'Si cambias de láser rojo (650 nm) a azul (450 nm), ¿qué le sucede al ancho de franja Δy?',
          zh: '如果将红光激光（650 nm）更换为蓝光激光（450 nm）而保持 L 和 d 不变，干涉条纹宽度 Δy 会怎么变？',
        },
        options: [
          { en: 'Decreases (Narrower fringes)', bn: 'হ্রাস পায় (সংকীর্ণ ডোরা)', es: 'Disminuye (franjas más estrechas)', zh: '变窄 (更窄的条纹)' },
          { en: 'Increases (Wider fringes)', bn: 'বৃদ্ধি পায় (প্রশস্ত ডোরা)', es: 'Aumenta (franjas más anchas)', zh: '变宽' },
          { en: 'Remains unchanged', bn: 'একই থাকে', es: 'Permanece igual', zh: '保持不变' },
          { en: 'Fringes disappear completely', bn: 'ডোরা সম্পূর্ণ অদৃশ্য হয়ে যায়', es: 'Las franjas desaparecen', zh: '条纹完全消失' },
        ],
        correctIndex: 0,
        solution: {
          en: 'Since Δy = λL / d, fringe width is directly proportional to wavelength. Shorter blue wavelength gives narrower fringes.',
          bn: 'যেহেতু Δy ∝ λ, তরঙ্গদৈর্ঘ্য কম হলে ডোরার প্রস্থও হ্রাস পায়।',
          es: 'Como Δy es proporcional a λ, una menor longitud de onda produce franjas más estrechas.',
          zh: '根据 Δy = λL / d，条纹宽度与波长成正比。蓝光较短的波长会产生更窄的干涉条纹。',
        },
      },
    ],
    simulationType: 'young_double_slit',
    graphConfig: {
      title: {
        en: 'Fringe Width Δy vs Slit Distance d (L = 1.5 m, λ = 650 nm)',
        bn: 'ডোরা প্রস্থ Δy বনাম চির ব্যবধান d',
        es: 'Ancho de Franja Δy vs Separación d',
        zh: '条纹宽度 Δy vs 双缝间距 d',
      },
      xAxisLabel: { en: 'Slit Distance d', bn: 'চির ব্যবধান d', es: 'Separación d', zh: '双缝间距 d' },
      xAxisUnit: 'mm',
      yAxisLabel: { en: 'Fringe Width Δy', bn: 'ডোরা প্রস্থ Δy', es: 'Ancho Δy', zh: '条纹宽度 Δy' },
      yAxisUnit: 'mm',
      generatePoints: ({ λ = 650, L = 1.5 }) => {
        const points = [];
        for (let dist = 0.1; dist <= 1.0; dist += 0.05) {
          const dy = (((λ * 1e-9) * L) / (dist * 1e-3)) * 1e3;
          points.push({ x: Number(dist.toFixed(2)), y: Number(dy.toFixed(2)) });
        }
        return points;
      },
    },
    relatedIds: ['wave_equation', 'snells_law'],
  },

  // 5. ELECTROMAGNETISM: Coulomb's Law
  {
    id: 'coulombs_law',
    categoryId: 'electromagnetism',
    difficulty: 'intermediate',
    tags: ['Electromagnetism', 'Electrostatics', 'Electric Force', 'Charge', 'Coulomb'],
    title: {
      en: "Coulomb's Law of Electrostatics",
      bn: 'কুলম্বের স্থিরতড়িৎ সূত্র',
      es: 'Ley de Coulomb de la Electrostática',
      zh: '库仑静电定律',
    },
    formulaTex: 'F = k_e \\frac{|q_1 q_2|}{r^2}',
    definition: {
      en: 'The magnitude of electrostatic force between two point electric charges is directly proportional to the product of charges and inversely proportional to the square of distance between them.',
      bn: 'দুটি বিন্দু আধানের মধ্যকার স্থিরতড়িৎ আকর্ষন বা বিকর্ষণ বল তাদের আধানের গুণফলের সমানুপাতিক এবং মধ্যবর্তী দূরত্বের বর্গের ব্যস্তানুপাতিক।',
      es: 'La fuerza electrostática entre dos cargas puntuales es proporcional al producto de las cargas e inversamente proporcional al cuadrado de la distancia.',
      zh: '两点电荷之间的静电力大小与两电荷电量乘积成正比，与它们之间距离的平方成反比。',
    },
    simpleExplanation: {
      en: 'Like charges (+ and +) repel; opposite charges (+ and -) attract. Moving charges twice as far reduces force to 1/4.',
      bn: 'সমধর্মী আধান বিকর্ষণ করে; বিপরীত আধান আকর্ষণ করে। দূরত্ব দ্বিগুণ করলে বল ৪ ভাগের ১ ভাগে নেমে আসে।',
      es: 'Cargas iguales se repelen; opuestas se atraen. Duplicar la distancia reduce la fuerza a una cuarta parte.',
      zh: '同种电荷相斥，异种电荷相吸。将电荷距离拉大一倍会使作用力衰减至 1/4。',
    },
    realLifeMeaning: {
      en: 'Coulomb electrostatic attraction holds negatively charged electrons in orbit around positively charged atomic nuclei, forming all molecules and matter.',
      bn: 'কুলম্বের আকর্ষণ বল ঋণাত্মক ইলেকট্রনকে ধনাত্মক নিউক্লিয়াসের চারপাশে কক্ষপথে ধরে রেখে সমস্ত পরমাণু ও পদার্থ গঠন করে।',
      es: 'Mantiene a los electrones orbitando alrededor del núcleo atómico, formando moléculas y materia.',
      zh: '库仑静电引力将带负电的电子束缚在带正电的原子核周围，从而形成了所有分子和物质。',
    },
    realLifeAnimationSteps: [
      {
        frameTitle: {
          en: '1. Like Charges Repelling',
          bn: '১. সমধর্মী আধানের বিকর্ষণ',
          es: '1. Cargas Iguales Repeliéndose',
          zh: '1. 同种电荷相互排斥',
        },
        description: {
          en: 'Two positive charges (+q1 and +q2) experience outwards repulsive forces F pushing them apart.',
          bn: 'দুটি ধনাত্মক আধান (+q1 ও +q2) বাইরের দিকে বিকর্ষণ বল F অনুভব করে দূরে সরে যায়।',
          es: 'Dos cargas positivas experimentan fuerzas de repulsión alejándolas.',
          zh: '两个正电荷（+q1 和 +q2）承受向外的排斥力 F，使彼此推开。',
        },
        visualType: 'charge_repulsion',
      },
      {
        frameTitle: {
          en: '2. Inverse-Square Law Effect',
          bn: '২. ব্যস্তানুপাতিক বর্গ প্রভাব',
          es: '2. Efecto del Cuadrado Inverso',
          zh: '2. 平方反比定律效应',
        },
        description: {
          en: 'Halving distance r increases attractive force F by 4x.',
          bn: 'দূরত্ব r অর্ধেক করলে আকর্ষণ বল F চারগুণ (4x) বৃদ্ধি পায়।',
          es: 'Reducir la distancia a la mitad aumenta la fuerza 4 veces.',
          zh: '将距离 r 减半会使吸引力 F 增大 4 倍。',
        },
        visualType: 'inverse_square_charge',
      },
    ],
    variables: [
      {
        symbol: 'q_1',
        name: { en: 'Charge 1', bn: 'প্রথম আধান', es: 'Carga 1', zh: '电荷 1' },
        unit: 'μC',
        description: {
          en: 'Quantity of electric charge on first particle in microcoulombs',
          bn: 'প্রথম কণার আধানের পরিমাণ (মাইক্রোকুলম্ব)',
          es: 'Cantidad de carga eléctrica en microculombios',
          zh: '第一个粒子的微库仑电荷量',
        },
        defaultVal: 5,
        min: -50,
        max: 50,
        step: 1,
      },
      {
        symbol: 'q_2',
        name: { en: 'Charge 2', bn: 'দ্বিতীয় আধান', es: 'Carga 2', zh: '电荷 2' },
        unit: 'μC',
        description: {
          en: 'Quantity of electric charge on second particle in microcoulombs',
          bn: 'দ্বিতীয় কণার আধানের পরিমাণ',
          es: 'Cantidad de carga en la segunda partícula',
          zh: '第二个粒子的微库仑电荷量',
        },
        defaultVal: -5,
        min: -50,
        max: 50,
        step: 1,
      },
      {
        symbol: 'r',
        name: { en: 'Separation Distance', bn: 'মধ্যবর্তী দূরত্ব', es: 'Distancia de Separación', zh: '电荷间距' },
        unit: 'm',
        description: {
          en: 'Distance separating charge centers in meters',
          bn: 'আধান দুটির মধ্যকার দূরত্ব',
          es: 'Distancia entre centros de ambas cargas',
          zh: '两个电荷中心之间的米数距离',
        },
        defaultVal: 0.5,
        min: 0.05,
        max: 3.0,
        step: 0.05,
      },
    ],
    derivedFormulas: [
      {
        targetSymbol: 'F',
        formulaTex: 'F = 8.988 \\times 10^9 \\frac{|q_1 q_2| \\times 10^{-12}}{r^2}',
        calculate: (i) => (8.988e9 * Math.abs((i.q_1 ?? 5) * (i.q_2 ?? -5)) * 1e-12) / Math.pow(i.r ?? 0.5, 2),
        substitutionSteps: (i, r) => [
          {
            en: `F = (8.988 × 10⁹ × |${i.q_1} × ${i.q_2}| × 10⁻¹²) / ${i.r}²`,
            bn: `F = (৮.৯৮৮ × ১০⁹ × |${i.q_1} × ${i.q_2}| × ১০⁻¹²) / ${i.r}²`,
            es: `F = (8.988 × 10⁹ × |${i.q_1} × ${i.q_2}| × 10⁻¹²) / ${i.r}²`,
            zh: `F = (8.988 × 10⁹ × |${i.q_1} × ${i.q_2}| × 10⁻¹²) / ${i.r}²`,
          },
          {
            en: `Electrostatic Force F = ${r.toFixed(3)} N`,
            bn: `স্থিরতড়িৎ বল F = ${r.toFixed(3)} নিউটন`,
            es: `Fuerza Electrostática F = ${r.toFixed(3)} N`,
            zh: `静电力 F = ${r.toFixed(3)} N`,
          },
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ex_coulomb_1',
        title: {
          en: 'Attraction Force Between Two Charges',
          bn: 'দুটি আধানের মধ্যে আকর্ষণ বল',
          es: 'Fuerza de Atracción Entre Dos Cargas',
          zh: '两个电荷之间的吸引力',
        },
        question: {
          en: 'Calculate force between q1 = +4 μC and q2 = -6 μC separated by r = 0.3 m.',
          bn: 'q1 = +৪ μC এবং q2 = -৬ μC আধান দুটি r = ০.৩ মিটার দূরে অবস্থিত। তাদের আকর্ষণ বল কত?',
          es: 'Calcular fuerza entre q1 = +4 μC y q2 = -6 μC separadas por r = 0.3 m.',
          zh: '计算间距 r = 0.3 m 的电荷 q1 = +4 μC 与 q2 = -6 μC 之间的作用力。',
        },
        given: { q_1: 4, q_2: -6, r: 0.3 },
        steps: [
          {
            en: 'Formula: F = k (|q1 q2|) / r² (where k = 8.988 × 10⁹ N·m²/C²)',
            bn: 'সূত্র: F = k (|q1 q2|) / r²',
            es: 'Fórmula: F = k (|q1 q2|) / r²',
            zh: '公式: F = k (|q1 q2|) / r²',
          },
          {
            en: 'F = (8.988 × 10⁹ × 24 × 10⁻¹²) / 0.09 = 2.397 N',
            bn: 'F = (৮.৯৮৮ × ১০⁹ × ২৪ × ১০⁻¹²) / ০.০৯ = ২.৩৯৭ নিউটন',
            es: 'F = 2.397 N (atractiva)',
            zh: 'F = 2.397 N（吸引力）',
          },
        ],
        answer: '2.40',
        unit: 'N',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_coulomb_1',
        question: {
          en: 'If distance r between two electric charges is doubled, what happens to electrostatic force F?',
          bn: 'দুটি আধানের মধ্যবর্তী দূরত্ব r দ্বিগুণ করা হলে স্থিরতড়িৎ বল F এর কী ঘটবে?',
          es: 'Si la distancia r entre dos cargas se duplica, ¿qué le sucede a la fuerza F?',
          zh: '如果两个电荷之间的距离 r 翻倍，静电力 F 会发生什么变化？',
        },
        options: [
          { en: 'Drops to 1/4 (25%)', bn: '৪ ভাগের ১ ভাগে নেমে আসে (২৫%)', es: 'Cae a una cuarta parte (1/4)', zh: '降至 1/4（25%）' },
          { en: 'Halves to 1/2', bn: 'অর্ধেক হয় (১/২)', es: 'Se reduce a la mitad', zh: '减半 (1/2)' },
          { en: 'Doubles to 2x', bn: 'দ্বিগুণ হয়', es: 'Se duplica', zh: '翻倍 (2x)' },
          { en: 'Quadruples to 4x', bn: 'চারগুণ হয়', es: 'Se cuadruplica', zh: '变为 4 倍' },
        ],
        correctIndex: 0,
        solution: {
          en: 'Because F ∝ 1/r², doubling distance (2r)² produces 4 in denominator, dropping force to 1/4.',
          bn: 'যেহেতু F ∝ ১/r², দূরত্ব দ্বিগুণ করলে বল ৪ ভাগের ১ ভাগে হ্রাস পায়।',
          es: 'Por la ley del cuadrado inverso F ∝ 1/r², duplicar r reduce la fuerza a 1/4.',
          zh: '由于 F ∝ 1/r²，使距离翻倍 (2r)² 会使分母变为 4，从而使作用力降至 1/4。',
        },
      },
    ],
    simulationType: 'coulomb_charges',
    graphConfig: {
      title: {
        en: 'Electrostatic Force F vs Distance r (q1 = +5 μC, q2 = -5 μC)',
        bn: 'স্থিরতড়িৎ বল F বনাম দূরত্ব r',
        es: 'Fuerza F vs Distancia r',
        zh: '静电力 F vs 距离 r',
      },
      xAxisLabel: { en: 'Distance r', bn: 'দূরত্ব r', es: 'Distancia r', zh: '距离 r' },
      xAxisUnit: 'm',
      yAxisLabel: { en: 'Electrostatic Force F', bn: 'স্থিরতড়িৎ বল F', es: 'Fuerza F', zh: '静电力 F' },
      yAxisUnit: 'N',
      generatePoints: ({ q_1 = 5, q_2 = -5 }) => {
        const points = [];
        for (let dist = 0.1; dist <= 2.0; dist += 0.1) {
          const force = (8.988e9 * Math.abs(q_1 * q_2) * 1e-12) / (dist * dist);
          points.push({ x: Number(dist.toFixed(2)), y: Number(force.toFixed(2)) });
        }
        return points;
      },
    },
    relatedIds: ['ohms_law'],
  },

  // 6. CLASSICAL MECHANICS: Simple Harmonic Motion (Pendulum / Spring)
  {
    id: 'simple_harmonic_motion',
    categoryId: 'mechanics',
    difficulty: 'intermediate',
    tags: ['Classical Mechanics', 'Oscillations', 'Springs', 'Period', 'Harmonic'],
    title: {
      en: 'Simple Harmonic Motion',
      bn: 'সরল ছন্দিত স্পন্দন',
      es: 'Movimiento Armónico Simple',
      zh: '简谐运动',
    },
    formulaTex: 'T = 2\\pi \\sqrt{\\frac{m}{k}}',
    definition: {
      en: 'Repetitive back-and-forth movement where restoring force is directly proportional to displacement and acts towards equilibrium.',
      bn: 'যে পর্যাবৃত্ত গতিতে প্রত্যয়নী বল সরণের সমানুপাতিক এবং সর্বদা সাম্যাবস্থান অভিমুখী।',
      es: 'Movimiento oscilatorio periódico donde la fuerza restauradora es proporcional al desplazamiento.',
      zh: '回复力与位移成正比且指向平衡位置的往复周期性运动。',
    },
    simpleExplanation: {
      en: 'A mass bouncing on a spring oscillates up and down. A heavier mass slows down oscillation, making period T longer.',
      bn: 'স্প্রিংয়ে ঝোলানো ভর উপরে-নিচে দুলতে থাকে। ভর বেশি হলে দোলন শ্লথ হয়ে পর্যায়কাল T বেড়ে যায়।',
      es: 'Una masa en un resorte oscila. Una masa más pesada ralentiza la oscilación alargando el período T.',
      zh: '悬挂在弹簧上的质量上下震荡。质量越大，震荡越慢，周期 T 越长。',
    },
    realLifeMeaning: {
      en: 'Pendulum clocks, car suspension shock absorbers, guitar strings, and earthquake dampers in tall skyscrapers all operate on Simple Harmonic Motion principles.',
      bn: 'দোলক ঘড়ি, গাড়ির শকবজর্বার, গিটারের তার এবং হাইরাইজ ভবনের ভূমিকম্প প্রতিরোধক সিস্টেম SHM নীতিতে কাজ করে।',
      es: 'Relojes de péndulo, amortiguadores de autos y cuerdas de guitarra operan con movimiento armónico.',
      zh: '钟摆、汽车避震弹簧、吉他琴弦和摩天大楼的抗震阻尼器都基于简谐运动原理运行。',
    },
    realLifeAnimationSteps: [
      {
        frameTitle: {
          en: '1. Spring Displacement & Restoring Force',
          bn: '১. স্প্রিং সরণ ও প্রত্যয়নী বল',
          es: '1. Desplazamiento y Fuerza Restauradora',
          zh: '1. 弹簧位移与回复力',
        },
        description: {
          en: 'Pulling mass down creates Hooke restoring force F = -kx pulling it back toward center.',
          bn: 'ভরকে নিচে টানলে হুকের সূত্রানুযায়ী প্রত্যয়নী বল F = -kx তৈরি হয়ে কেন্দ্রে টেনে আনে।',
          es: 'Tirar la masa genera fuerza restauradora F = -kx hacia el centro.',
          zh: '向下拉动质量会产生胡克回复力 F = -kx 将其拉回中心。',
        },
        visualType: 'spring_oscillation',
      },
      {
        frameTitle: {
          en: '2. Energy Transfer Loop',
          bn: '২. শক্তি রূপান্তর চক্র',
          es: '2. Ciclo de Transferencia de Energía',
          zh: '2. 能量转换循环',
        },
        description: {
          en: 'Potential energy peaks at extremities; Kinetic energy peaks as mass speeds through center.',
          bn: 'প্রান্তে বিভব শক্তি সর্বাধিক হয় এবং মাঝখানে অতিক্রমের সময় গতিশক্তি সর্বাধিক হয়।',
          es: 'La energía potencial es máxima en los extremos; la cinética es máxima en el centro.',
          zh: '在两端时势能达到峰值；当质量越过中心时动能达到峰值。',
        },
        visualType: 'harmonic_energy',
      },
    ],
    variables: [
      {
        symbol: 'm',
        name: { en: 'Oscillating Mass', bn: 'দোলক ভর', es: 'Masa Oscilante', zh: '振动质量' },
        unit: 'kg',
        description: {
          en: 'Mass attached to spring or pendulum bob',
          bn: 'স্প্রিং বা দোলকে ঝুলন্ত ভর',
          es: 'Masa unida al resorte',
          zh: '附加在弹簧或单摆上的质量',
        },
        defaultVal: 2,
        min: 0.1,
        max: 20,
        step: 0.2,
      },
      {
        symbol: 'k',
        name: { en: 'Spring Stiffness Constant', bn: 'স্প্রিং ধ্রুবক', es: 'Constante del Resorte', zh: '弹簧劲度系数' },
        unit: 'N/m',
        description: {
          en: 'Stiffness of spring measuring force per meter stretch',
          bn: 'প্রতি মিটার প্রসারণে স্প্রিংয়ের বল বা দৃঢ়তা',
          es: 'Rigidez del resorte en N/m',
          zh: '衡量弹簧每米伸长量的劲度系数',
        },
        defaultVal: 50,
        min: 5,
        max: 500,
        step: 5,
      },
    ],
    derivedFormulas: [
      {
        targetSymbol: 'T',
        formulaTex: 'T = 2\\pi \\sqrt{\\frac{m}{k}}',
        calculate: (i) => 2 * Math.PI * Math.sqrt((i.m ?? 2) / (i.k ?? 50)),
        substitutionSteps: (i, r) => [
          {
            en: `T = 2 × 3.1416 × √(${i.m} / ${i.k})`,
            bn: `T = ২ × ৩.১৪১৬ × √(${i.m} / ${i.k})`,
            es: `T = 2 × 3.1416 × √(${i.m} / ${i.k})`,
            zh: `T = 2 × 3.1416 × √(${i.m} / ${i.k})`,
          },
          {
            en: `Oscillation Period T = ${r.toFixed(3)} s`,
            bn: `পর্যায়কাল T = ${r.toFixed(3)} সেকেন্ড`,
            es: `Período T = ${r.toFixed(3)} s`,
            zh: `振动周期 T = ${r.toFixed(3)} s`,
          },
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ex_shm_1',
        title: {
          en: 'Period of Mass on Spring',
          bn: 'স্প্রিংয়ে ঝুলন্ত ভরের পর্যায়কাল',
          es: 'Período de Masa en Resorte',
          zh: '弹簧振子的周期',
        },
        question: {
          en: 'A 0.5 kg mass hangs from a spring with k = 200 N/m. Calculate period T of oscillation.',
          bn: 'k = ২০০ নিউটন/মি স্প্রিং ধ্রুবকযুক্ত স্প্রিংয়ে ০.৫ কেজি ভর ঝোলানো হলো। পর্যায়কাল T কত?',
          es: 'Masa de 0.5 kg cuelga de un resorte con k = 200 N/m. Calcular período T.',
          zh: '一个 0.5 kg 的质量悬挂在 k = 200 N/m 的弹簧上。计算振动周期 T。',
        },
        given: { m: 0.5, k: 200 },
        steps: [
          {
            en: 'Formula: T = 2π √(m / k)',
            bn: 'সূত্র: T = ২π √(m / k)',
            es: 'Fórmula: T = 2π √(m / k)',
            zh: '公式: T = 2π √(m / k)',
          },
          {
            en: 'T = 2 × 3.1416 × √(0.5 / 200) = 6.2832 × 0.05 = 0.314 s',
            bn: 'T = ৬.২৮৩২ × ০.০৫ = ০.৩১৪ সেকেন্ড',
            es: 'T = 0.314 s',
            zh: 'T = 0.314 s',
          },
        ],
        answer: '0.314',
        unit: 's',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq_shm_1',
        question: {
          en: 'If oscillating mass m is quadrupled (4x) while spring constant k remains unchanged, what happens to period T?',
          bn: 'স্প্রিং ধ্রুবক k একই রেখে ভর m চারগুণ (৪x) করা হলে পর্যায়কাল T কেমন হবে?',
          es: 'Si la masa m se cuadruplica (4x) manteniendo k constante, ¿qué le pasa al período T?',
          zh: '如果振动质量 m 增加至 4 倍而劲度系数 k 不变，周期 T 会发生什么变化？',
        },
        options: [
          { en: 'Doubles (2x T)', bn: 'দ্বিগুণ হয় (২x T)', es: 'Se duplica (2x T)', zh: '翻倍 (2x T)' },
          { en: 'Quadruples (4x T)', bn: 'চারগুণ হয় (৪x T)', es: 'Se cuadruplica', zh: '变为 4 倍' },
          { en: 'Halves (1/2 T)', bn: 'অর্ধেক হয়', es: 'Se reduce a la mitad', zh: '减半 (1/2 T)' },
          { en: 'Remains unchanged', bn: 'একই থাকে', es: 'Permanece igual', zh: '保持不变' },
        ],
        correctIndex: 0,
        solution: {
          en: 'Since T ∝ √m, replacing m with 4m yields √4 = 2, which doubles period T.',
          bn: 'যেহেতু T ∝ √m, ভর ৪ গুণ করলে বর্গমূলের কারণে পর্যায়কাল ২ গুণ হয়।',
          es: 'Como T es proporcional a √m, √4 = 2, por lo que el período se duplica.',
          zh: '因为 T ∝ √m，将 m 换成 4m 会产生 √4 = 2，使周期 T 翻倍。',
        },
      },
    ],
    simulationType: 'simple_harmonic',
    graphConfig: {
      title: {
        en: 'Period T vs Mass m (for fixed Spring Constant k = 50 N/m)',
        bn: 'পর্যায়কাল T বনাম ভর m',
        es: 'Período T vs Masa m',
        zh: '周期 T vs 质量 m',
      },
      xAxisLabel: { en: 'Mass m', bn: 'ভর m', es: 'Masa m', zh: '质量 m' },
      xAxisUnit: 'kg',
      yAxisLabel: { en: 'Period T', bn: 'পর্যায়কাল T', es: 'Período T', zh: '周期 T' },
      yAxisUnit: 's',
      generatePoints: ({ k = 50 }) => {
        const points = [];
        for (let mass = 0.2; mass <= 10; mass += 0.5) {
          const tVal = 2 * Math.PI * Math.sqrt(mass / k);
          points.push({ x: Number(mass.toFixed(1)), y: Number(tVal.toFixed(2)) });
        }
        return points;
      },
    },
    relatedIds: ['newtons_second_law', 'kinetic_potential_energy'],
  },
];
