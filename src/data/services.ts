import type { Locale } from "../i18n/config";

export interface ServiceProblem {
  title: string;
  description: string;
}

export interface ServiceSegment {
  title: string;
  items: readonly string[];
  ctaLabel: string;
  whatsappText: string;
}

export interface ServiceDifferentiator {
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceDetail {
  slug: string;
  number: string;
  name: string;
  shortTitle: string;
  segmentLabel: string;
  heroTitle: string;
  heroIntro: string;
  summary: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  whatsappIntro: string;
  quoteOption: string;
  problemsHeading: string;
  problemsIntro: string;
  problems: readonly ServiceProblem[];
  segmentsHeading: string;
  segmentsIntro: string;
  segments: readonly ServiceSegment[];
  differentiatorsHeading: string;
  differentiatorsIntro: string;
  differentiators: readonly ServiceDifferentiator[];
  faqHeading: string;
  faqIntro: string;
  faqs: readonly ServiceFaq[];
}

const servicesPt: readonly ServiceDetail[] = [
  {
    slug: "instalacoes-eletricas",
    number: "01",
    name: "Instalações Elétricas",
    shortTitle: "Instalações Elétricas",
    segmentLabel: "Residencial · Comercial · Industrial",
    heroTitle: "Instalações Elétricas Residenciais, Comerciais e Industriais",
    heroIntro:
      "Projetos, montagens de quadros elétricos, iluminação, ligação à terra e manutenção de emergência 24h com segurança técnica e conformidade normativa.",
    summary:
      "Quadros elétricos, iluminação LED, tomadas, ligação à terra e manutenção de emergência 24h.",
    image: "/img/eletrica.jpg",
    imageAlt: "Quadro elétrico organizado com disjuntores e cablagem identificada",
    whatsappIntro:
      "Olá! Acedi ao site da Andreson Zeus e gostaria de solicitar um orçamento para instalações elétricas.",
    quoteOption: "Instalações Elétricas",
    problemsHeading: "Problemas que resolvemos no seu imóvel",
    problemsIntro:
      "Atuamos na raiz da avaria elétrica para evitar riscos de curto-circuito, danos em equipamentos e desperdício de energia.",
    problems: [
      {
        title: "Disjuntores a disparar",
        description:
          "Diagnóstico de sobrecarga, divisão equilibrada de circuitos e substituição de componentes.",
      },
      {
        title: "Cablagem antiga ou aquecida",
        description:
          "Remodelação completa de cabos subdimensionados para suportar equipamentos modernos com segurança.",
      },
      {
        title: "Falta de ligação à terra e DPS",
        description:
          "Proteção contra choques elétricos e descargas atmosféricas para preservar os seus bens.",
      },
      {
        title: "Avarias e emergências 24h",
        description:
          "Atendimento ágil para restabelecimento de energia em residências e empresas.",
      },
    ],
    segmentsHeading: "Tipos de instalações e serviços",
    segmentsIntro:
      "Soluções à medida para cada escala de projeto, do apartamento ao pavilhão industrial.",
    segments: [
      {
        title: "Elétrica Residencial",
        items: [
          "Montagem e atualização de quadros elétricos",
          "Iluminação LED decorativa e funcional",
          "Circuitos dedicados para ar condicionado e cozinha",
          "Tomadas, interruptores e reparações rápidas",
        ],
        ctaLabel: "Solicitar para residência",
        whatsappText:
          "Olá! Gostaria de um orçamento para instalação elétrica residencial.",
      },
      {
        title: "Elétrica Comercial",
        items: [
          "Infraestrutura para lojas, escritórios e clínicas",
          "Iluminação de montras e áreas de atendimento",
          "Quadros de distribuição trifásicos",
          "Manutenção preventiva programada",
        ],
        ctaLabel: "Solicitar para comércio",
        whatsappText:
          "Olá! Gostaria de um orçamento para instalação elétrica comercial.",
      },
      {
        title: "Elétrica Industrial",
        items: [
          "Quadros de comando e distribuição de carga",
          "Caminhos de cabos, tubagens e cablagem estruturada",
          "Sistemas de ligação à terra e proteção contra sobretensões",
          "Inspeção técnica e correção de falhas",
        ],
        ctaLabel: "Solicitar para indústria",
        whatsappText:
          "Olá! Gostaria de uma avaliação técnica para elétrica industrial.",
      },
    ],
    differentiatorsHeading: "Por que confiar a sua rede elétrica à Andreson Zeus?",
    differentiatorsIntro:
      "A segurança elétrica não admite improvisos. A nossa equipa trabalha com diagnóstico preciso e materiais certificados.",
    differentiators: [
      {
        title: "Atendimento 24 horas",
        description: "Disponibilidade total para emergências e manutenção.",
      },
      {
        title: "Normas e Segurança",
        description: "Dimensionamento correto de cabos, disjuntores e proteção.",
      },
      {
        title: "Equipa Qualificada",
        description: "Profissionais experientes em baixa tensão e quadros.",
      },
      {
        title: "Orçamento Transparente",
        description: "Âmbito claro antes de iniciar qualquer serviço.",
      },
    ],
    faqHeading: "Perguntas frequentes",
    faqIntro: "Tire as suas dúvidas sobre instalações elétricas e atendimento.",
    faqs: [
      {
        question: "Atendem emergências elétricas 24 horas?",
        answer:
          "Sim. Realizamos atendimento de emergência 24h para falhas de energia, disjuntores a disparar e curtos-circuitos através do telefone ou WhatsApp +351 915 567 089.",
      },
      {
        question: "Como funciona o pedido de orçamento?",
        answer:
          "Pode preencher o formulário na página de contacto ou enviar mensagem pelo WhatsApp indicando o tipo de imóvel e a necessidade. A nossa equipa avalia e envia a proposta ou agenda visita técnica.",
      },
      {
        question: "Realizam a substituição completa de quadros elétricos antigos?",
        answer:
          "Sim. Substituímos quadros antigos por soluções atuais com identificação de circuitos, disjuntores adequados, proteção diferencial (DR) e proteção contra sobretensões (DPS).",
      },
    ],
  },
  {
    slug: "energia-solar",
    number: "02",
    name: "Energia Solar",
    shortTitle: "Energia Solar",
    segmentLabel: "Sistemas Fotovoltaicos",
    heroTitle: "Sistemas Fotovoltaicos e Energia Solar com Poupança Real",
    heroIntro:
      "Dimensionamento personalizado, instalação de painéis solares e inversores de elevada eficiência para reduzir a sua fatura de eletricidade com segurança.",
    summary:
      "Dimensionamento e montagem de painéis solares e inversores para reduzir a sua fatura de energia.",
    image: "/img/fotovoltaica-telhado.jpg",
    imageAlt: "Painéis solares fotovoltaicos instalados sobre cobertura residencial",
    whatsappIntro:
      "Olá! Acedi ao site da Andreson Zeus e gostaria de solicitar um orçamento para energia solar.",
    quoteOption: "Energia Solar (Fotovoltaica)",
    problemsHeading: "Por que investir em energia solar agora?",
    problemsIntro:
      "Transforme a exposição solar da sua cobertura em redução imediata de custos fixos e valorização do imóvel.",
    problems: [
      {
        title: "Fatura de energia elevada",
        description:
          "Reduza significativamente os gastos mensais com eletricidade desde o início da produção.",
      },
      {
        title: "Aumentos tarifários",
        description:
          "Proteja a sua casa ou empresa contra oscilações constantes nas tarifas energéticas.",
      },
      {
        title: "Autonomia e armazenamento",
        description:
          "Opções com baterias para manter cargas essenciais em funcionamento em falhas da rede.",
      },
      {
        title: "Valorização do imóvel",
        description:
          "Energia limpa que aumenta o desempenho energético e o valor patrimonial.",
      },
    ],
    segmentsHeading: "Soluções fotovoltaicas à medida",
    segmentsIntro:
      "Do estudo de sombreamento à ligação final do inversor, com foco em rendimento e segurança.",
    segments: [
      {
        title: "Solar Residencial",
        items: [
          "Dimensionamento conforme o perfil de consumo",
          "Fixação segura para telhas cerâmicas ou metálicas",
          "Monitorização da produção pelo telemóvel",
          "Proteção CC/CA completa no quadro",
        ],
        ctaLabel: "Solicitar para residência",
        whatsappText:
          "Olá! Gostaria de um orçamento para energia solar residencial.",
      },
      {
        title: "Comercial e Industrial",
        items: [
          "Projetos de maior potência para empresas e armazéns",
          "Aproveitamento máximo do período diurno de operação",
          "Estruturas para coberturas planas ou inclinadas",
          "Retorno financeiro previsível e estruturado",
        ],
        ctaLabel: "Solicitar para empresa",
        whatsappText:
          "Olá! Gostaria de um orçamento para energia solar comercial.",
      },
      {
        title: "Manutenção e Expansão",
        items: [
          "Limpeza técnica de módulos fotovoltaicos",
          "Inspeção de inversores, ligações e quadros de proteção",
          "Ampliação de sistemas já existentes",
          "Integração de carregadores para veículos elétricos",
        ],
        ctaLabel: "Agendar manutenção",
        whatsappText:
          "Olá! Preciso de manutenção ou expansão de sistema solar.",
      },
    ],
    differentiatorsHeading: "Segurança elétrica e engenharia fotovoltaica",
    differentiatorsIntro:
      "Como também executamos instalações elétricas completas, asseguramos que toda a rede do imóvel esteja preparada para o sistema solar.",
    differentiators: [
      {
        title: "Dimensionamento real",
        description: "Análise da fatura de energia e da área útil da cobertura.",
      },
      {
        title: "Equipamentos certificados",
        description: "Painéis e inversores com garantia de fabricante.",
      },
      {
        title: "Adequação do quadro",
        description: "Proteção contra sobretensões e ligação à terra integradas.",
      },
      {
        title: "Suporte pós-instalação",
        description: "Acompanhamento direto pelo WhatsApp.",
      },
    ],
    faqHeading: "Perguntas frequentes sobre energia solar",
    faqIntro: "Esclareça as principais dúvidas antes de solicitar o seu orçamento.",
    faqs: [
      {
        question: "Quanto tempo demora a instalação de um sistema residencial?",
        answer:
          "Na maioria das habitações, a montagem física dos painéis, inversor e proteções é concluída entre 1 e 3 dias úteis, com impacto mínimo na rotina do imóvel.",
      },
      {
        question: "O sistema funciona em dias nublados?",
        answer:
          "Sim. Os módulos fotovoltaicos continuam a produzir energia através da radiação difusa em dias nublados, embora com menor intensidade do que sob sol direto.",
      },
      {
        question: "Que informação devo enviar para pedir um orçamento?",
        answer:
          "Basta indicar o consumo médio mensal (em kWh ou valor da fatura), o tipo de imóvel e a localização aproximada através do formulário ou do WhatsApp.",
      },
    ],
  },
  {
    slug: "avac",
    number: "03",
    name: "AVAC",
    shortTitle: "AVAC (Climatização)",
    segmentLabel: "Ar Condicionado e Climatização",
    heroTitle: "AVAC: Instalação e Manutenção de Ar Condicionado",
    heroIntro:
      "Conforto térmico, ar mais limpo e menor consumo elétrico. Realizamos instalação técnica, higienização, carga de gás e manutenção para residências e empresas.",
    summary:
      "Instalação técnica, carga de gás, higienização e manutenção preventiva de sistemas de climatização.",
    image: "/img/AVAC.webp",
    imageAlt: "Técnico a inspecionar tubagem e ligações de sistema AVAC",
    whatsappIntro:
      "Olá! Acedi ao site da Andreson Zeus e gostaria de solicitar um orçamento para AVAC.",
    quoteOption: "AVAC (Ar Condicionado)",
    problemsHeading: "Problemas que resolvemos na climatização",
    problemsIntro:
      "Equipamentos sem manutenção consomem mais energia e acumulam impurezas. Cuidamos do desempenho completo do seu sistema.",
    problems: [
      {
        title: "Equipamento não arrefece",
        description:
          "Verificação de fugas, teste de pressão com azoto e recarga precisa de fluido refrigerante.",
      },
      {
        title: "Maus odores e alergias",
        description:
          "Higienização profunda de turbinas, permutadores e filtros para remover pó e microrganismos.",
      },
      {
        title: "Fugas de água no interior",
        description:
          "Desobstrução de drenagens e correção do nivelamento e isolamento térmico das tubagens.",
      },
      {
        title: "Consumo elevado",
        description:
          "Afinação de rendimento, limpeza de unidades exteriores e ligação elétrica dedicada.",
      },
    ],
    segmentsHeading: "Serviços de climatização e AVAC",
    segmentsIntro:
      "Atendimento completo para sistemas split, multisplit, cassete e condutas.",
    segments: [
      {
        title: "Instalação Completa",
        items: [
          "Split mural, multisplit, consola e cassete",
          "Vácuo na tubagem conforme especificação do fabricante",
          "Pré-instalação em obras novas e remodelações",
          "Ponto elétrico dedicado com proteção",
        ],
        ctaLabel: "Solicitar instalação",
        whatsappText:
          "Olá! Gostaria de um orçamento para instalação de ar condicionado.",
      },
      {
        title: "Higienização e Preventiva",
        items: [
          "Limpeza completa com proteção coletora sem sujar o espaço",
          "Aplicação de produto higienizante adequado",
          "Lavagem da unidade condensadora exterior",
          "Planos periódicos para escritórios e lojas",
        ],
        ctaLabel: "Agendar higienização",
        whatsappText:
          "Olá! Gostaria de agendar higienização de ar condicionado.",
      },
      {
        title: "Reparações e Carga de Gás",
        items: [
          "Diagnóstico eletrónico de placas e sensores",
          "Localização de fugas e reparação de tubagens",
          "Recarga de gás R32 e R410A com balança",
          "Desinstalação e reinstalação em mudanças",
        ],
        ctaLabel: "Solicitar reparação",
        whatsappText:
          "Olá! Preciso de reparação ou carga de gás no meu ar condicionado.",
      },
    ],
    differentiatorsHeading: "Instalação técnica que preserva a garantia do aparelho",
    differentiatorsIntro:
      "Seguimos as exigências dos fabricantes com bomba de vácuo, tubagem de cobre adequada e alimentação elétrica segura.",
    differentiators: [
      {
        title: "Atendimento ágil",
        description: "Agendamento rápido pelo WhatsApp para maior comodidade.",
      },
      {
        title: "Serviço limpo",
        description: "Proteção do ambiente durante furações e higienizações.",
      },
      {
        title: "Parte elétrica incluída",
        description: "Instalamos o circuito e disjuntor dedicados quando necessário.",
      },
      {
        title: "Verificação completa",
        description: "Testes de estanquidade, drenagem e rendimento térmico.",
      },
    ],
    faqHeading: "Perguntas frequentes sobre AVAC",
    faqIntro:
      "Principais dúvidas sobre instalação e manutenção de climatização.",
    faqs: [
      {
        question: "Com que frequência devo fazer a higienização do ar condicionado?",
        answer:
          "Em habitações recomenda-se a manutenção preventiva a cada 6 a 12 meses. Em ambientes comerciais com uso intenso, a cada 3 a 6 meses.",
      },
      {
        question: "Ajudam a escolher a capacidade ideal para a divisão?",
        answer:
          "Sim. Avaliamos a área da divisão, exposição solar e número de ocupantes ou equipamentos para indicar a potência mais adequada.",
      },
      {
        question: "Fazem a ligação elétrica em conjunto com a instalação do equipamento?",
        answer:
          "Sim. A nossa equipa executa tanto a instalação frigorígena como a alimentação elétrica dedicada a partir do quadro.",
      },
    ],
  },
  {
    slug: "pinturas",
    number: "04",
    name: "Pinturas",
    shortTitle: "Pinturas",
    segmentLabel: "Residencial · Comercial · Industrial",
    heroTitle: "Pintura Residencial, Comercial e Industrial com Acabamento Limpo",
    heroIntro:
      "Preparação rigorosa de superfícies, pintura interior e exterior, impermeabilização e proteção de mobiliário para renovar o seu espaço sem sujidade.",
    summary:
      "Preparação de superfícies, pintura interior e exterior, impermeabilização e acabamento limpo.",
    image: "/img/pintura.webp",
    imageAlt: "Profissional a executar pintura interior junto ao teto",
    objectPosition: "object-top",
    whatsappIntro:
      "Olá! Acedi ao site da Andreson Zeus e gostaria de solicitar um orçamento para pinturas.",
    quoteOption: "Pinturas",
    problemsHeading: "Problemas que resolvemos nas suas paredes",
    problemsIntro:
      "Uma boa pintura começa na preparação da base para assegurar durabilidade, cobertura uniforme e proteção contra humidade.",
    problems: [
      {
        title: "Humidade e bolor",
        description:
          "Tratamento antifúngico, raspagem de zonas soltas e aplicação de tintas laváveis e impermeáveis.",
      },
      {
        title: "Fissuras e descasque",
        description:
          "Correção com massa adequada, lixamento fino e aplicação de primário preparador.",
      },
      {
        title: "Fachadas desgastadas",
        description:
          "Tintas acrílicas e elastoméricas resistentes ao sol e à chuva para proteger o exterior.",
      },
      {
        title: "Renovação rápida",
        description:
          "Execução organizada com proteção de pavimentos, rodapés, móveis e tomadas.",
      },
    ],
    segmentsHeading: "Serviços de pintura por segmento",
    segmentsIntro:
      "Atendimento completo para imóveis habitados, lojas em funcionamento ou espaços industriais.",
    segments: [
      {
        title: "Pintura Residencial",
        items: [
          "Apartamentos, moradias, salas, quartos e tetos",
          "Preparação com massa e lixamento controlado",
          "Pintura de portas, aros e rodapés",
          "Proteção total de mobiliário e pavimentos",
        ],
        ctaLabel: "Solicitar para residência",
        whatsappText:
          "Olá! Gostaria de um orçamento para pintura residencial.",
      },
      {
        title: "Pintura Comercial",
        items: [
          "Escritórios, lojas, clínicas e restaurantes",
          "Tintas laváveis de secagem rápida e baixo odor",
          "Horários flexíveis para não interromper o negócio",
          "Renovação de fachadas e montras",
        ],
        ctaLabel: "Solicitar para comércio",
        whatsappText:
          "Olá! Gostaria de um orçamento para pintura comercial.",
      },
      {
        title: "Pintura Industrial",
        items: [
          "Armazéns, pavilhões, garagens e áreas técnicas",
          "Pintura epóxi e demarcação de pavimentos",
          "Tratamento anticorrosivo de estruturas metálicas",
          "Revestimentos de elevada resistência mecânica",
        ],
        ctaLabel: "Solicitar para indústria",
        whatsappText:
          "Olá! Gostaria de um orçamento para pintura industrial.",
      },
    ],
    differentiatorsHeading: "Cuidado em cada demão, respeito pelo seu espaço",
    differentiatorsIntro:
      "Entregamos o espaço pronto a utilizar, limpo e com acabamento uniforme em paredes, tetos e fachadas.",
    differentiators: [
      {
        title: "Proteção e limpeza",
        description: "Lonas e fitas em pavimentos, rodapés e mobiliário.",
      },
      {
        title: "Tintas de qualidade",
        description: "Materiais adequados para maior rendimento e durabilidade.",
      },
      {
        title: "Prazos cumpridos",
        description: "Planeamento claro desde o orçamento até à entrega.",
      },
      {
        title: "Serviço integrado",
        description: "Pode ser combinado com elétrica e AVAC na mesma obra.",
      },
    ],
    faqHeading: "Perguntas frequentes sobre pintura",
    faqIntro: "Tire as suas dúvidas antes de solicitar o seu orçamento.",
    faqs: [
      {
        question: "O orçamento inclui mão de obra e materiais?",
        answer:
          "Podemos apresentar o orçamento apenas com mão de obra ou completo com tintas, massas e materiais de proteção incluídos, conforme a sua preferência.",
      },
      {
        question: "Fazem reparações de massa antes de pintar?",
        answer:
          "Sim. Corrigimos fissuras, furos, zonas descascadas e manchas de humidade antes de iniciar a aplicação das demãos de tinta.",
      },
      {
        question: "É possível pintar com o imóvel mobilado?",
        answer:
          "Sim. Protegemos móveis, pavimentos e equipamentos com lonas e fitas apropriadas e organizamos o trabalho por divisões para reduzir incómodos.",
      },
    ],
  },
];

const servicesEn: readonly ServiceDetail[] = [
  {
    slug: "instalacoes-eletricas",
    number: "01",
    name: "Electrical Installations",
    shortTitle: "Electrical Installations",
    segmentLabel: "Residential · Commercial · Industrial",
    heroTitle: "Residential, Commercial & Industrial Electrical Installations",
    heroIntro:
      "Electrical design, distribution board assembly, lighting, grounding, and 24/7 emergency maintenance with technical safety and code compliance.",
    summary:
      "Distribution panels, LED lighting, outlets, grounding, and 24/7 emergency maintenance.",
    image: "/img/eletrica.jpg",
    imageAlt: "Organized electrical panel with breakers and labeled wiring",
    whatsappIntro:
      "Hello! I visited the Andreson Zeus website and would like a quote for electrical installations.",
    quoteOption: "Instalações Elétricas",
    problemsHeading: "Electrical issues we solve in your property",
    problemsIntro:
      "We address the root cause of electrical faults to prevent short circuits, equipment damage, and energy waste.",
    problems: [
      {
        title: "Tripping breakers",
        description:
          "Overload diagnostics, balanced circuit distribution, and component replacement.",
      },
      {
        title: "Old or overheating wiring",
        description:
          "Full rewiring of undersized cables to safely power modern appliances.",
      },
      {
        title: "Missing grounding & surge protection",
        description:
          "Protection against electric shock and surges to safeguard people and equipment.",
      },
      {
        title: "24/7 faults & emergencies",
        description:
          "Rapid response to restore power safely in homes and commercial spaces.",
      },
    ],
    segmentsHeading: "Types of installations and services",
    segmentsIntro:
      "Tailored electrical solutions for every project scale, from apartments to industrial warehouses.",
    segments: [
      {
        title: "Residential Electrical",
        items: [
          "Assembly and upgrade of electrical panels",
          "Functional and decorative LED lighting",
          "Dedicated circuits for AC units and kitchens",
          "Outlets, switches, and rapid repairs",
        ],
        ctaLabel: "Request for home",
        whatsappText:
          "Hello! I would like a quote for residential electrical installation.",
      },
      {
        title: "Commercial Electrical",
        items: [
          "Infrastructure for shops, offices, and clinics",
          "Display window and reception lighting",
          "Three-phase distribution boards",
          "Scheduled preventive maintenance",
        ],
        ctaLabel: "Request for business",
        whatsappText:
          "Hello! I would like a quote for commercial electrical installation.",
      },
      {
        title: "Industrial Electrical",
        items: [
          "Control cabinets and heavy-load distribution",
          "Cable trays, conduits, and structured cabling",
          "Grounding grids and surge protection",
          "Technical inspection and fault correction",
        ],
        ctaLabel: "Request for industry",
        whatsappText:
          "Hello! I would like a technical assessment for industrial electrical work.",
      },
    ],
    differentiatorsHeading: "Why trust your electrical network to Andreson Zeus?",
    differentiatorsIntro:
      "Electrical safety leaves no room for guesswork. Our team works with accurate diagnostics and certified materials.",
    differentiators: [
      {
        title: "24/7 availability",
        description: "Full readiness for electrical emergencies and urgent maintenance.",
      },
      {
        title: "Standards & safety",
        description: "Proper sizing of cables, breakers, and protective devices.",
      },
      {
        title: "Qualified team",
        description: "Experienced technicians in low-voltage systems and panels.",
      },
      {
        title: "Transparent quotes",
        description: "Clear scope defined before any work begins.",
      },
    ],
    faqHeading: "Frequently asked questions",
    faqIntro: "Answers to common questions about electrical installations and service.",
    faqs: [
      {
        question: "Do you handle 24/7 electrical emergencies?",
        answer:
          "Yes. We provide 24-hour emergency support for power outages, tripping breakers, and short circuits by phone or WhatsApp at +351 915 567 089.",
      },
      {
        question: "How does requesting a quote work?",
        answer:
          "Fill out the form on our contact page or message us on WhatsApp with your property type and needs. Our team reviews it and sends a proposal or schedules a visit.",
      },
      {
        question: "Do you replace outdated distribution boards completely?",
        answer:
          "Yes. We replace old panels with modern boards featuring labeled circuits, properly rated breakers, RCD protection, and surge arresters (SPD).",
      },
    ],
  },
  {
    slug: "energia-solar",
    number: "02",
    name: "Solar Energy",
    shortTitle: "Solar Energy",
    segmentLabel: "Photovoltaic Systems",
    heroTitle: "Photovoltaic Systems & Solar Energy with Real Savings",
    heroIntro:
      "Custom sizing, solar panel installation, and high-efficiency inverters to lower your electricity bill safely.",
    summary:
      "Sizing and installation of solar panels and inverters to lower your electricity bill.",
    image: "/img/fotovoltaica-telhado.jpg",
    imageAlt: "Photovoltaic solar panels installed on a residential roof",
    whatsappIntro:
      "Hello! I visited the Andreson Zeus website and would like a quote for solar energy.",
    quoteOption: "Energia Solar (Fotovoltaica)",
    problemsHeading: "Why invest in solar energy now?",
    problemsIntro:
      "Turn the sunlight hitting your roof into immediate fixed-cost savings and higher property value.",
    problems: [
      {
        title: "High electricity bills",
        description:
          "Significantly cut monthly electricity expenses from your first month of generation.",
      },
      {
        title: "Tariff increases",
        description:
          "Shield your home or business against ongoing electricity rate hikes.",
      },
      {
        title: "Autonomy & storage",
        description:
          "Battery storage options to keep essential loads running during grid outages.",
      },
      {
        title: "Property value",
        description:
          "Clean renewable energy that raises energy efficiency ratings and asset value.",
      },
    ],
    segmentsHeading: "Custom photovoltaic solutions",
    segmentsIntro:
      "From shading analysis to final inverter commissioning, built for efficiency and safety.",
    segments: [
      {
        title: "Residential Solar",
        items: [
          "Sizing tailored to your household consumption",
          "Secure mounting for ceramic or metal roofs",
          "Mobile monitoring of solar generation",
          "Full DC/AC protection on the board",
        ],
        ctaLabel: "Request for home",
        whatsappText:
          "Hello! I would like a quote for residential solar energy.",
      },
      {
        title: "Commercial & Industrial",
        items: [
          "High-capacity arrays for businesses and warehouses",
          "Maximum yield during daytime operating hours",
          "Mounting structures for flat or pitched roofs",
          "Predictable, structured return on investment",
        ],
        ctaLabel: "Request for business",
        whatsappText:
          "Hello! I would like a quote for commercial solar energy.",
      },
      {
        title: "Maintenance & Expansion",
        items: [
          "Technical cleaning of photovoltaic modules",
          "Inspection of inverters, connections, and protection boxes",
          "Expansion of existing solar installations",
          "Integration of EV charging stations",
        ],
        ctaLabel: "Schedule maintenance",
        whatsappText:
          "Hello! I need maintenance or expansion for a solar system.",
      },
    ],
    differentiatorsHeading: "Electrical safety meets photovoltaic engineering",
    differentiatorsIntro:
      "Because we also handle full electrical installations, we ensure your property's entire grid is ready for solar.",
    differentiators: [
      {
        title: "Accurate sizing",
        description: "Review of your power bill and usable roof area.",
      },
      {
        title: "Certified equipment",
        description: "Panels and inverters backed by manufacturer warranties.",
      },
      {
        title: "Panel upgrades",
        description: "Integrated surge protection and proper grounding.",
      },
      {
        title: "After-sales support",
        description: "Direct technical follow-up via WhatsApp.",
      },
    ],
    faqHeading: "Solar energy FAQ",
    faqIntro: "Key answers before requesting your solar quote.",
    faqs: [
      {
        question: "How long does a residential installation take?",
        answer:
          "For most homes, physical mounting of panels, inverter, and protections takes 1 to 3 business days with minimal disruption.",
      },
      {
        question: "Does the system still produce power on cloudy days?",
        answer:
          "Yes. Photovoltaic panels continue generating electricity from diffuse daylight on cloudy days, though at lower output than under direct sun.",
      },
      {
        question: "What details should I share for a quote?",
        answer:
          "Share your average monthly consumption (kWh or bill amount), property type, and approximate location via our form or WhatsApp.",
      },
    ],
  },
  {
    slug: "avac",
    number: "03",
    name: "HVAC",
    shortTitle: "HVAC (Climate Control)",
    segmentLabel: "Air Conditioning & Climate Control",
    heroTitle: "HVAC: Air Conditioning Installation & Maintenance",
    heroIntro:
      "Thermal comfort, cleaner air, and lower energy usage. We provide technical installation, deep cleaning, refrigerant charging, and maintenance.",
    summary:
      "Technical installation, refrigerant recharge, sanitization, and preventive HVAC maintenance.",
    image: "/img/AVAC.webp",
    imageAlt: "Technician inspecting HVAC piping and connections",
    whatsappIntro:
      "Hello! I visited the Andreson Zeus website and would like a quote for HVAC services.",
    quoteOption: "AVAC (Ar Condicionado)",
    problemsHeading: "Climate control issues we solve",
    problemsIntro:
      "Unserviced units consume more electricity and build up allergens. We keep your system running cleanly and efficiently.",
    problems: [
      {
        title: "Unit not cooling",
        description:
          "Leak detection, nitrogen pressure testing, and accurate refrigerant recharge.",
      },
      {
        title: "Unpleasant odors & allergies",
        description:
          "Deep cleaning of blowers, coils, and filters to eliminate dust and microbes.",
      },
      {
        title: "Indoor water leaks",
        description:
          "Drain clearing, leveling adjustment, and proper pipe insulation.",
      },
      {
        title: "High power draw",
        description:
          "Efficiency tuning, outdoor condenser washing, and dedicated electrical supply.",
      },
    ],
    segmentsHeading: "HVAC & climate control services",
    segmentsIntro:
      "Complete support for wall-split, multi-split, cassette, and ducted systems.",
    segments: [
      {
        title: "Complete Installation",
        items: [
          "Wall-split, multi-split, floor-ceiling, and cassette units",
          "Vacuum purging of lines to manufacturer spec",
          "Pre-installation during builds and renovations",
          "Dedicated protected electrical circuit",
        ],
        ctaLabel: "Request installation",
        whatsappText:
          "Hello! I would like a quote for air conditioning installation.",
      },
      {
        title: "Sanitization & Preventive Care",
        items: [
          "Mess-free cleaning with protective collection bag",
          "Certified antibacterial coil treatment",
          "Washing of outdoor condenser unit",
          "Scheduled plans for offices and shops",
        ],
        ctaLabel: "Schedule cleaning",
        whatsappText:
          "Hello! I would like to schedule air conditioning sanitization.",
      },
      {
        title: "Repairs & Gas Recharge",
        items: [
          "Electronic diagnostics of boards and sensors",
          "Leak tracing and copper line repairs",
          "Measured R32 and R410A refrigerant charging",
          "Removal and reinstallation during moves",
        ],
        ctaLabel: "Request repair",
        whatsappText:
          "Hello! I need air conditioning repair or refrigerant recharge.",
      },
    ],
    differentiatorsHeading: "Technical installation that protects equipment warranty",
    differentiatorsIntro:
      "We follow manufacturer guidelines using vacuum pumps, properly sized copper piping, and safe power wiring.",
    differentiators: [
      {
        title: "Fast scheduling",
        description: "Quick booking via WhatsApp at your convenience.",
      },
      {
        title: "Clean execution",
        description: "Full protection of furniture and surfaces while drilling or cleaning.",
      },
      {
        title: "Electrical work included",
        description: "We run dedicated circuits and breakers whenever needed.",
      },
      {
        title: "Full testing",
        description: "Leak, drainage, and thermal performance checks.",
      },
    ],
    faqHeading: "HVAC frequently asked questions",
    faqIntro: "Key answers about air conditioning installation and servicing.",
    faqs: [
      {
        question: "How often should air conditioning units be cleaned?",
        answer:
          "For homes, preventive maintenance is recommended every 6 to 12 months; for high-traffic commercial spaces, every 3 to 6 months.",
      },
      {
        question: "Can you help choose the right BTU capacity?",
        answer:
          "Yes. We assess room size, sun exposure, occupancy, and equipment heat load to recommend the exact capacity.",
      },
      {
        question: "Do you handle the electrical connection with the installation?",
        answer:
          "Yes. Our team handles both the refrigerant piping and dedicated electrical supply from the panel.",
      },
    ],
  },
  {
    slug: "pinturas",
    number: "04",
    name: "Painting",
    shortTitle: "Painting",
    segmentLabel: "Residential · Commercial · Industrial",
    heroTitle: "Residential, Commercial & Industrial Painting with Clean Finishes",
    heroIntro:
      "Thorough surface preparation, interior and exterior painting, waterproofing, and full furniture protection to refresh your space cleanly.",
    summary:
      "Surface prep, interior and exterior painting, waterproofing, and spotless finishes.",
    image: "/img/pintura.webp",
    imageAlt: "Painter applying clean interior finish near ceiling",
    objectPosition: "object-top",
    whatsappIntro:
      "Hello! I visited the Andreson Zeus website and would like a quote for painting services.",
    quoteOption: "Pinturas",
    problemsHeading: "Wall & facade issues we resolve",
    problemsIntro:
      "Great painting starts with proper surface prep for lasting durability, even coverage, and moisture protection.",
    problems: [
      {
        title: "Dampness & mold",
        description:
          "Anti-fungal treatment, scraping loose layers, and washable damp-resistant coatings.",
      },
      {
        title: "Cracks & peeling",
        description:
          "Filler repair, fine sanding, and sealing primers before topcoats.",
      },
      {
        title: "Weathered facades",
        description:
          "Weather- and UV-resistant acrylic and elastomeric exterior paints.",
      },
      {
        title: "Clean, fast turnaround",
        description:
          "Organized execution with full floor, baseboard, and furniture masking.",
      },
    ],
    segmentsHeading: "Painting services by segment",
    segmentsIntro:
      "Reliable execution for occupied homes, active retail spaces, and industrial sites.",
    segments: [
      {
        title: "Residential Painting",
        items: [
          "Apartments, houses, living rooms, bedrooms, and ceilings",
          "Skimming, patching, and controlled sanding",
          "Painting of doors, frames, and baseboards",
          "Complete protection of furniture and flooring",
        ],
        ctaLabel: "Request for home",
        whatsappText:
          "Hello! I would like a quote for residential painting.",
      },
      {
        title: "Commercial Painting",
        items: [
          "Offices, shops, clinics, and restaurants",
          "Fast-drying, low-odor washable coatings",
          "Flexible hours to avoid business disruption",
          "Facade and storefront refreshment",
        ],
        ctaLabel: "Request for business",
        whatsappText:
          "Hello! I would like a quote for commercial painting.",
      },
      {
        title: "Industrial Painting",
        items: [
          "Warehouses, halls, garages, and technical areas",
          "Epoxy floor coatings and safety line marking",
          "Anti-corrosion treatment for steel structures",
          "High-durability protective coatings",
        ],
        ctaLabel: "Request for industry",
        whatsappText:
          "Hello! I would like a quote for industrial painting.",
      },
    ],
    differentiatorsHeading: "Care in every coat, respect for your space",
    differentiatorsIntro:
      "We hand back your space ready to use, clean, and evenly finished across walls, ceilings, and facades.",
    differentiators: [
      {
        title: "Masking & cleanliness",
        description: "Drop cloths and tape protecting floors, trim, and furniture.",
      },
      {
        title: "Quality coatings",
        description: "Trusted paints for better coverage and lasting color.",
      },
      {
        title: "On-schedule delivery",
        description: "Clear timeline from initial quote to handover.",
      },
      {
        title: "Integrated trades",
        description: "Can be coordinated alongside electrical and HVAC work.",
      },
    ],
    faqHeading: "Painting frequently asked questions",
    faqIntro: "Helpful answers before requesting your painting quote.",
    faqs: [
      {
        question: "Does the quote include labor and materials?",
        answer:
          "We can quote labor-only or a complete package including paints, fillers, and masking materials, as you prefer.",
      },
      {
        question: "Do you repair cracks and plaster before painting?",
        answer:
          "Yes. We patch cracks, holes, peeling areas, and damp marks before applying primer and paint coats.",
      },
      {
        question: "Can you paint a furnished home?",
        answer:
          "Yes. We cover furniture, floors, and fixtures thoroughly and work room by room to minimize disruption.",
      },
    ],
  },
];

const servicesEs: readonly ServiceDetail[] = [
  {
    slug: "instalacoes-eletricas",
    number: "01",
    name: "Instalaciones Eléctricas",
    shortTitle: "Instalaciones Eléctricas",
    segmentLabel: "Residencial · Comercial · Industrial",
    heroTitle: "Instalaciones Eléctricas Residenciales, Comerciales e Industriales",
    heroIntro:
      "Proyectos, montaje de cuadros eléctricos, iluminación, puesta a tierra y mantenimiento de urgencia 24h con seguridad técnica y cumplimiento normativo.",
    summary:
      "Cuadros eléctricos, iluminación LED, tomas, puesta a tierra y mantenimiento urgente 24h.",
    image: "/img/eletrica.jpg",
    imageAlt: "Cuadro eléctrico organizado con magnetotérmicos y cableado identificado",
    whatsappIntro:
      "¡Hola! He visitado la web de Andreson Zeus y me gustaría solicitar presupuesto para instalaciones eléctricas.",
    quoteOption: "Instalações Elétricas",
    problemsHeading: "Problemas que resolvemos en su inmueble",
    problemsIntro:
      "Actuamos en la raíz del fallo eléctrico para evitar cortocircuitos, averías en equipos y pérdidas de energía.",
    problems: [
      {
        title: "Interruptores que saltan",
        description:
          "Diagnóstico de sobrecargas, reparto equilibrado de circuitos y sustitución de protecciones.",
      },
      {
        title: "Cableado antiguo o recalentado",
        description:
          "Renovación completa de líneas subdimensionadas para soportar equipos actuales con seguridad.",
      },
      {
        title: "Falta de puesta a tierra y DPS",
        description:
          "Protección contra descargas eléctricas y sobretensiones para proteger sus bienes.",
      },
      {
        title: "Averías y urgencias 24h",
        description:
          "Atención ágil para restablecer el suministro en viviendas y empresas.",
      },
    ],
    segmentsHeading: "Tipos de instalaciones y servicios",
    segmentsIntro:
      "Soluciones a medida para cada escala de proyecto, desde viviendas hasta naves industriales.",
    segments: [
      {
        title: "Eléctrica Residencial",
        items: [
          "Montaje y actualización de cuadros eléctricos",
          "Iluminación LED decorativa y funcional",
          "Circuitos dedicados para aire acondicionado y cocina",
          "Tomas, interruptores y reparaciones rápidas",
        ],
        ctaLabel: "Solicitar para vivienda",
        whatsappText:
          "¡Hola! Me gustaría pedir presupuesto para instalación eléctrica residencial.",
      },
      {
        title: "Eléctrica Comercial",
        items: [
          "Infraestructura para tiendas, oficinas y clínicas",
          "Iluminación de escaparates y zonas de atención",
          "Cuadros de distribución trifásicos",
          "Mantenimiento preventivo programado",
        ],
        ctaLabel: "Solicitar para comercio",
        whatsappText:
          "¡Hola! Me gustaría pedir presupuesto para instalación eléctrica comercial.",
      },
      {
        title: "Eléctrica Industrial",
        items: [
          "Cuadros de mando y distribución de potencia",
          "Bandejas portacables, canalizaciones y cableado estructurado",
          "Puesta a tierra y protección contra sobretensiones",
          "Inspección técnica y corrección de fallos",
        ],
        ctaLabel: "Solicitar para industria",
        whatsappText:
          "¡Hola! Me gustaría solicitar una evaluación técnica para eléctrica industrial.",
      },
    ],
    differentiatorsHeading: "¿Por qué confiar su red eléctrica a Andreson Zeus?",
    differentiatorsIntro:
      "La seguridad eléctrica no admite improvisaciones. Nuestro equipo trabaja con diagnóstico preciso y materiales certificados.",
    differentiators: [
      {
        title: "Atención 24 horas",
        description: "Disponibilidad continua para urgencias y mantenimiento.",
      },
      {
        title: "Normativa y Seguridad",
        description: "Dimensionamiento correcto de cables, interruptores y protecciones.",
      },
      {
        title: "Equipo Cualificado",
        description: "Profesionales con experiencia en baja tensión y cuadros.",
      },
      {
        title: "Presupuesto Transparente",
        description: "Alcance definido con claridad antes de iniciar los trabajos.",
      },
    ],
    faqHeading: "Preguntas frecuentes",
    faqIntro: "Resuelva sus dudas sobre instalaciones eléctricas y asistencia.",
    faqs: [
      {
        question: "¿Atienden urgencias eléctricas las 24 horas?",
        answer:
          "Sí. Prestamos atención urgente 24h por cortes de suministro, saltos de diferencial y cortocircuitos por teléfono o WhatsApp en el +351 915 567 089.",
      },
      {
        question: "¿Cómo funciona la solicitud de presupuesto?",
        answer:
          "Puede rellenar el formulario en la página de contacto o escribir por WhatsApp indicando el tipo de inmueble y la necesidad. Valoramos el caso y enviamos propuesta.",
      },
      {
        question: "¿Sustituyen por completo cuadros eléctricos antiguos?",
        answer:
          "Sí. Reemplazamos cuadros antiguos por soluciones actuales con circuitos identificados, protecciones diferenciales (DR) y descargadores de sobretensión (DPS).",
      },
    ],
  },
  {
    slug: "energia-solar",
    number: "02",
    name: "Energía Solar",
    shortTitle: "Energía Solar",
    segmentLabel: "Sistemas Fotovoltaicos",
    heroTitle: "Sistemas Fotovoltaicos y Energía Solar con Ahorro Real",
    heroIntro:
      "Dimensionamiento a medida, instalación de paneles solares e inversores de alta eficiencia para reducir su factura eléctrica con seguridad.",
    summary:
      "Dimensionamiento e instalación de paneles solares e inversores para reducir su factura eléctrica.",
    image: "/img/fotovoltaica-telhado.jpg",
    imageAlt: "Paneles solares fotovoltaicos instalados sobre cubierta residencial",
    whatsappIntro:
      "¡Hola! He visitado la web de Andreson Zeus y me gustaría solicitar presupuesto para energía solar.",
    quoteOption: "Energia Solar (Fotovoltaica)",
    problemsHeading: "¿Por qué invertir en energía solar ahora?",
    problemsIntro:
      "Convierta la radiación solar de su cubierta en ahorro inmediato de costes fijos y revalorización del inmueble.",
    problems: [
      {
        title: "Factura eléctrica elevada",
        description:
          "Reduzca de forma notable el gasto mensual de electricidad desde el inicio de la generación.",
      },
      {
        title: "Subidas tarifarias",
        description:
          "Proteja su vivienda o empresa frente a incrementos constantes en la tarifa eléctrica.",
      },
      {
        title: "Autonomía y almacenamiento",
        description:
          "Opciones con baterías para mantener cargas esenciales activas ante cortes de red.",
      },
      {
        title: "Valorización del inmueble",
        description:
          "Energía limpia que mejora la calificación energética y el valor de su propiedad.",
      },
    ],
    segmentsHeading: "Soluciones fotovoltaicas a medida",
    segmentsIntro:
      "Desde el estudio de sombras hasta la puesta en marcha del inversor, con foco en rendimiento y seguridad.",
    segments: [
      {
        title: "Solar Residencial",
        items: [
          "Dimensionamiento adaptado a su perfil de consumo",
          "Fijación segura para teja cerámica o cubierta metálica",
          "Monitorización de producción desde el móvil",
          "Protección CC/CA completa en el cuadro",
        ],
        ctaLabel: "Solicitar para vivienda",
        whatsappText:
          "¡Hola! Me gustaría pedir presupuesto para energía solar residencial.",
      },
      {
        title: "Comercial e Industrial",
        items: [
          "Proyectos de mayor potencia para empresas y almacenes",
          "Máximo aprovechamiento durante el horario diurno",
          "Estructuras para cubiertas planas o inclinadas",
          "Retorno financiero previsible y estructurado",
        ],
        ctaLabel: "Solicitar para empresa",
        whatsappText:
          "¡Hola! Me gustaría pedir presupuesto para energía solar comercial.",
      },
      {
        title: "Mantenimiento y Ampliación",
        items: [
          "Limpieza técnica de módulos fotovoltaicos",
          "Revisión de inversores, conexiones y cuadros de protección",
          "Ampliación de instalaciones ya existentes",
          "Integración de cargadores para vehículos eléctricos",
        ],
        ctaLabel: "Programar mantenimiento",
        whatsappText:
          "¡Hola! Necesito mantenimiento o ampliación de mi instalación solar.",
      },
    ],
    differentiatorsHeading: "Seguridad eléctrica e ingeniería fotovoltaica",
    differentiatorsIntro:
      "Al ejecutar también instalaciones eléctricas completas, garantizamos que toda la red del inmueble esté preparada para la planta solar.",
    differentiators: [
      {
        title: "Dimensionamiento real",
        description: "Análisis de su factura eléctrica y superficie útil de cubierta.",
      },
      {
        title: "Equipos certificados",
        description: "Paneles e inversores con garantía oficial de fabricante.",
      },
      {
        title: "Adecuación del cuadro",
        description: "Protección contra sobretensiones y puesta a tierra integradas.",
      },
      {
        title: "Soporte posinstalación",
        description: "Seguimiento directo por WhatsApp.",
      },
    ],
    faqHeading: "Preguntas frecuentes sobre energía solar",
    faqIntro: "Aclare las dudas principales antes de solicitar su presupuesto.",
    faqs: [
      {
        question: "¿Cuánto tarda la instalación de un sistema residencial?",
        answer:
          "En la mayoría de viviendas, el montaje físico de paneles, inversor y protecciones se completa en 1 a 3 días laborables.",
      },
      {
        question: "¿El sistema funciona en días nublados?",
        answer:
          "Sí. Los paneles fotovoltaicos siguen generando electricidad con la radiación difusa en días nublados, aunque con menor rendimiento que a pleno sol.",
      },
      {
        question: "¿Qué información necesito enviar para pedir presupuesto?",
        answer:
          "Basta con indicar su consumo medio mensual (en kWh o importe de factura), tipo de inmueble y ubicación aproximada por formulario o WhatsApp.",
      },
    ],
  },
  {
    slug: "avac",
    number: "03",
    name: "Climatización (AVAC)",
    shortTitle: "Climatización (AVAC)",
    segmentLabel: "Aire Acondicionado y Climatización",
    heroTitle: "Climatización: Instalación y Mantenimiento de Aire Acondicionado",
    heroIntro:
      "Confort térmico, aire más limpio y menor consumo eléctrico. Realizamos instalación técnica, higienización, carga de gas y mantenimiento.",
    summary:
      "Instalación técnica, carga de gas, higienización y mantenimiento preventivo de climatización.",
    image: "/img/AVAC.webp",
    imageAlt: "Técnico revisando tuberías y conexiones de climatización AVAC",
    whatsappIntro:
      "¡Hola! He visitado la web de Andreson Zeus y me gustaría solicitar presupuesto para climatización (AVAC).",
    quoteOption: "AVAC (Ar Condicionado)",
    problemsHeading: "Problemas que resolvemos en climatización",
    problemsIntro:
      "Los equipos sin mantenimiento consumen más energía y acumulan impurezas. Cuidamos el rendimiento integral de su sistema.",
    problems: [
      {
        title: "El equipo no enfría",
        description:
          "Detección de fugas, prueba de presión con nitrógeno y carga precisa de refrigerante.",
      },
      {
        title: "Malos olores y alergias",
        description:
          "Higienización profunda de turbinas, baterías y filtros para eliminar polvo y ácaros.",
      },
      {
        title: "Goteo en el interior",
        description:
          "Desatasco de desagües y corrección de nivelación y aislamiento térmico de tuberías.",
      },
      {
        title: "Consumo elevado",
        description:
          "Ajuste de rendimiento, limpieza de unidad exterior y línea eléctrica dedicada.",
      },
    ],
    segmentsHeading: "Servicios de climatización y AVAC",
    segmentsIntro:
      "Servicio integral para equipos split, multisplit, cassette y conductos.",
    segments: [
      {
        title: "Instalación Completa",
        items: [
          "Split mural, multisplit, consola y cassette",
          "Vacío en tuberías según especificaciones del fabricante",
          "Preinstalación en obras nuevas y reformas",
          "Punto eléctrico dedicado con protección",
        ],
        ctaLabel: "Solicitar instalación",
        whatsappText:
          "¡Hola! Me gustaría pedir presupuesto para instalación de aire acondicionado.",
      },
      {
        title: "Higienización y Preventivo",
        items: [
          "Limpieza completa con funda colectora sin manchar la estancia",
          "Aplicación de producto higienizante certificado",
          "Lavado de la unidad condensadora exterior",
          "Planes periódicos para oficinas y locales",
        ],
        ctaLabel: "Programar higienización",
        whatsappText:
          "¡Hola! Me gustaría concertar higienización de aire acondicionado.",
      },
      {
        title: "Reparaciones y Carga de Gas",
        items: [
          "Diagnóstico electrónico de placas y sensores",
          "Localización de fugas y reparación de tuberías",
          "Recarga de gas R32 y R410A con báscula",
          "Desinstalación y reinstalación por traslado",
        ],
        ctaLabel: "Solicitar reparación",
        whatsappText:
          "¡Hola! Necesito reparación o carga de gas para mi aire acondicionado.",
      },
    ],
    differentiatorsHeading: "Instalación técnica que preserva la garantía del equipo",
    differentiatorsIntro:
      "Cumplimos los requisitos de los fabricantes con bomba de vacío, tubería de cobre adecuada y alimentación eléctrica segura.",
    differentiators: [
      {
        title: "Atención ágil",
        description: "Cita rápida por WhatsApp para su comodidad.",
      },
      {
        title: "Trabajo limpio",
        description: "Protección de la estancia durante perforaciones y limpiezas.",
      },
      {
        title: "Parte eléctrica incluida",
        description: "Instalamos línea y magnetotérmico dedicado si es necesario.",
      },
      {
        title: "Comprobación completa",
        description: "Pruebas de estanqueidad, desagüe y rendimiento térmico.",
      },
    ],
    faqHeading: "Preguntas frecuentes sobre climatización",
    faqIntro: "Dudas habituales sobre instalación y mantenimiento de aire acondicionado.",
    faqs: [
      {
        question: "¿Cada cuánto debo higienizar el aire acondicionado?",
        answer:
          "En viviendas se recomienda mantenimiento preventivo cada 6 a 12 meses. En comercios con uso intensivo, cada 3 a 6 meses.",
      },
      {
        question: "¿Ayudan a elegir la potencia ideal para cada estancia?",
        answer:
          "Sí. Evaluamos superficie, orientación solar, ocupantes y equipos para recomendar la capacidad exacta.",
      },
      {
        question: "¿Realizan la conexión eléctrica junto con la instalación?",
        answer:
          "Sí. Nuestro equipo ejecuta tanto la instalación frigorífica como la línea eléctrica dedicada desde el cuadro.",
      },
    ],
  },
  {
    slug: "pinturas",
    number: "04",
    name: "Pinturas",
    shortTitle: "Pinturas",
    segmentLabel: "Residencial · Comercial · Industrial",
    heroTitle: "Pintura Residencial, Comercial e Industrial con Acabado Limpio",
    heroIntro:
      "Preparación minuciosa de superficies, pintura interior y exterior, impermeabilización y protección de mobiliario para renovar su espacio sin suciedad.",
    summary:
      "Preparación de superficies, pintura interior y exterior, impermeabilización y acabado limpio.",
    image: "/img/pintura.webp",
    imageAlt: "Profesional aplicando pintura interior junto al techo",
    objectPosition: "object-top",
    whatsappIntro:
      "¡Hola! He visitado la web de Andreson Zeus y me gustaría solicitar presupuesto para pintura.",
    quoteOption: "Pinturas",
    problemsHeading: "Problemas que resolvemos en sus paredes",
    problemsIntro:
      "Una buena pintura empieza en la preparación de la base para garantizar durabilidad, cobertura uniforme y protección frente a humedades.",
    problems: [
      {
        title: "Humedad y moho",
        description:
          "Tratamiento antifúngico, raspado de zonas sueltas y aplicación de pinturas lavables e impermeables.",
      },
      {
        title: "Fisuras y desconchados",
        description:
          "Reparación con masilla, lijado fino y aplicación de imprimación fijadora.",
      },
      {
        title: "Fachadas desgastadas",
        description:
          "Pinturas acrílicas y elastoméricas resistentes al sol y la lluvia para exteriores.",
      },
      {
        title: "Renovación rápida",
        description:
          "Ejecución ordenada protegiendo suelos, rodapiés, muebles y mecanismos.",
      },
    ],
    segmentsHeading: "Servicios de pintura por segmento",
    segmentsIntro:
      "Atención adaptada a viviendas habitadas, locales en actividad o espacios industriales.",
    segments: [
      {
        title: "Pintura Residencial",
        items: [
          "Pisos, chalets, salones, dormitorios y techos",
          "Emplastecido y lijado controlado",
          "Esmaltado de puertas, marcos y rodapiés",
          "Protección total de muebles y pavimentos",
        ],
        ctaLabel: "Solicitar para vivienda",
        whatsappText:
          "¡Hola! Me gustaría pedir presupuesto para pintura residencial.",
      },
      {
        title: "Pintura Comercial",
        items: [
          "Oficinas, tiendas, clínicas y restaurantes",
          "Pinturas lavables de secado rápido y bajo olor",
          "Horarios flexibles para no frenar su actividad",
          "Renovación de fachadas y escaparates",
        ],
        ctaLabel: "Solicitar para comercio",
        whatsappText:
          "¡Hola! Me gustaría pedir presupuesto para pintura comercial.",
      },
      {
        title: "Pintura Industrial",
        items: [
          "Almacenes, naves, garajes y áreas técnicas",
          "Pintura epoxi y señalización de suelos",
          "Tratamiento anticorrosivo de estructuras metálicas",
          "Revestimientos de alta resistencia mecánica",
        ],
        ctaLabel: "Solicitar para industria",
        whatsappText:
          "¡Hola! Me gustaría pedir presupuesto para pintura industrial.",
      },
    ],
    differentiatorsHeading: "Cuidado en cada mano, respeto por su espacio",
    differentiatorsIntro:
      "Entregamos el espacio listo para usar, limpio y con acabado uniforme en paredes, techos y fachadas.",
    differentiators: [
      {
        title: "Protección y limpieza",
        description: "Plásticos, lonas y cintas en suelos, rodapiés y mobiliario.",
      },
      {
        title: "Pinturas de calidad",
        description: "Materiales adecuados para mayor rendimiento y color duradero.",
      },
      {
        title: "Plazos cumplidos",
        description: "Planificación clara desde el presupuesto hasta la entrega.",
      },
      {
        title: "Servicio integrado",
        description: "Puede combinarse con electricidad y climatización en la misma obra.",
      },
    ],
    faqHeading: "Preguntas frecuentes sobre pintura",
    faqIntro: "Resuelva sus dudas antes de solicitar su presupuesto.",
    faqs: [
      {
        question: "¿El presupuesto incluye mano de obra y materiales?",
        answer:
          "Podemos presupuestar solo mano de obra o el servicio completo con pinturas, masillas y materiales de protección incluidos, según prefiera.",
      },
      {
        question: "¿Reparan grietas y masilla antes de pintar?",
        answer:
          "Sí. Corregimos fisuras, agujeros, desconchados y manchas de humedad antes de aplicar las manos de pintura.",
      },
      {
        question: "¿Se puede pintar con la vivienda amueblada?",
        answer:
          "Sí. Protegemos muebles, suelos y equipos con lonas y cintas y organizamos el trabajo por estancias para reducir molestias.",
      },
    ],
  },
];

const servicesFr: readonly ServiceDetail[] = [
  {
    slug: "instalacoes-eletricas",
    number: "01",
    name: "Installations Électriques",
    shortTitle: "Installations Électriques",
    segmentLabel: "Résidentiel · Commercial · Industriel",
    heroTitle: "Installations Électriques Résidentielles, Commerciales et Industrielles",
    heroIntro:
      "Études, montage de tableaux électriques, éclairage, mise à la terre et dépannage d'urgence 24h/24 avec sécurité technique et conformité aux normes.",
    summary:
      "Tableaux électriques, éclairage LED, prises, mise à la terre et dépannage d'urgence 24h/24.",
    image: "/img/eletrica.jpg",
    imageAlt: "Tableau électrique organisé avec disjoncteurs et câblage identifié",
    whatsappIntro:
      "Bonjour ! J'ai consulté le site d'Andreson Zeus et je souhaite un devis pour des installations électriques.",
    quoteOption: "Instalações Elétricas",
    problemsHeading: "Problèmes électriques que nous résolvons",
    problemsIntro:
      "Nous intervenons à la source de la panne pour éviter les risques de court-circuit, l'endommagement des appareils et les pertes d'énergie.",
    problems: [
      {
        title: "Disjoncteurs qui déclenchent",
        description:
          "Diagnostic de surcharge, répartition équilibrée des circuits et remplacement des composants.",
      },
      {
        title: "Câblage ancien ou en surchauffe",
        description:
          "Rénovation complète des lignes sous-dimensionnées pour alimenter en toute sécurité les appareils modernes.",
      },
      {
        title: "Absence de terre et parafoudre",
        description:
          "Protection contre les chocs électriques et les surtensions pour préserver vos équipements.",
      },
      {
        title: "Pannes et urgences 24h/24",
        description:
          "Intervention rapide pour rétablir le courant dans les logements et locaux professionnels.",
      },
    ],
    segmentsHeading: "Types d'installations et services",
    segmentsIntro:
      "Des solutions sur mesure pour chaque échelle de projet, de l'appartement au bâtiment industriel.",
    segments: [
      {
        title: "Électricité Résidentielle",
        items: [
          "Montage et mise aux normes de tableaux électriques",
          "Éclairage LED décoratif et fonctionnel",
          "Circuits dédiés pour climatisation et cuisine",
          "Prises, interrupteurs et dépannages rapides",
        ],
        ctaLabel: "Demander pour logement",
        whatsappText:
          "Bonjour ! Je souhaite un devis pour une installation électrique résidentielle.",
      },
      {
        title: "Électricité Commerciale",
        items: [
          "Infrastructure pour boutiques, bureaux et cliniques",
          "Éclairage de vitrines et zones d'accueil",
          "Tableaux de distribution triphasés",
          "Maintenance préventive planifiée",
        ],
        ctaLabel: "Demander pour commerce",
        whatsappText:
          "Bonjour ! Je souhaite un devis pour une installation électrique commerciale.",
      },
      {
        title: "Électricité Industrielle",
        items: [
          "Armoires de commande et distribution de puissance",
          "Chemins de câbles, conduits et câblage structuré",
          "Mise à la terre et protection contre les surtensions",
          "Inspection technique et correction de défauts",
        ],
        ctaLabel: "Demander pour industrie",
        whatsappText:
          "Bonjour ! Je souhaite une évaluation technique pour de l'électricité industrielle.",
      },
    ],
    differentiatorsHeading: "Pourquoi confier votre réseau électrique à Andreson Zeus ?",
    differentiatorsIntro:
      "La sécurité électrique n'admet aucune improvisation. Notre équipe travaille avec un diagnostic précis et du matériel certifié.",
    differentiators: [
      {
        title: "Intervention 24h/24",
        description: "Disponibilité permanente pour les urgences et la maintenance.",
      },
      {
        title: "Normes et Sécurité",
        description: "Dimensionnement exact des câbles, disjoncteurs et protections.",
      },
      {
        title: "Équipe Qualifiée",
        description: "Techniciens expérimentés en basse tension et tableaux.",
      },
      {
        title: "Devis Transparent",
        description: "Périmètre clairement défini avant le début des travaux.",
      },
    ],
    faqHeading: "Questions fréquentes",
    faqIntro: "Réponses à vos questions sur les installations électriques et nos interventions.",
    faqs: [
      {
        question: "Intervenez-vous 24h/24 pour les urgences électriques ?",
        answer:
          "Oui. Nous assurons un dépannage d'urgence 24h/24 en cas de coupure de courant, disjonction répétée ou court-circuit par téléphone ou WhatsApp au +351 915 567 089.",
      },
      {
        question: "Comment demander un devis ?",
        answer:
          "Remplissez le formulaire sur la page Contact ou envoyez-nous un message WhatsApp en précisant le type de bien et votre besoin. Nous vous répondons avec une proposition ou fixons une visite.",
      },
      {
        question: "Remplacez-vous intégralement les anciens tableaux électriques ?",
        answer:
          "Oui. Nous remplaçons les anciens tableaux par des équipements modernes avec repérage des circuits, disjoncteurs adaptés, protection différentielle (DR) et parafoudre (DPS).",
      },
    ],
  },
  {
    slug: "energia-solar",
    number: "02",
    name: "Énergie Solaire",
    shortTitle: "Énergie Solaire",
    segmentLabel: "Systèmes Photovoltaïques",
    heroTitle: "Systèmes Photovoltaïques et Énergie Solaire à Fort Rendement",
    heroIntro:
      "Dimensionnement sur mesure, pose de panneaux solaires et onduleurs haute efficacité pour réduire durablement votre facture d'électricité.",
    summary:
      "Dimensionnement et pose de panneaux solaires et d'onduleurs pour réduire votre facture énergétique.",
    image: "/img/fotovoltaica-telhado.jpg",
    imageAlt: "Panneaux solaires photovoltaïques installés sur une toiture résidentielle",
    whatsappIntro:
      "Bonjour ! J'ai consulté le site d'Andreson Zeus et je souhaite un devis pour l'énergie solaire.",
    quoteOption: "Energia Solar (Fotovoltaica)",
    problemsHeading: "Pourquoi investir dans le solaire dès maintenant ?",
    problemsIntro:
      "Transformez l'ensoleillement de votre toiture en économies immédiates sur vos charges fixes et en valorisation de votre bien.",
    problems: [
      {
        title: "Facture d'électricité élevée",
        description:
          "Réduisez nettement vos dépenses mensuelles d'électricité dès les premiers jours de production.",
      },
      {
        title: "Hausse des tarifs",
        description:
          "Protégez votre foyer ou votre entreprise contre les augmentations régulières du coût de l'énergie.",
      },
      {
        title: "Autonomie et stockage",
        description:
          "Options avec batteries pour maintenir les équipements essentiels en cas de coupure réseau.",
      },
      {
        title: "Valorisation du bien",
        description:
          "Une énergie propre qui améliore la performance énergétique et la valeur patrimoniale.",
      },
    ],
    segmentsHeading: "Solutions photovoltaïques sur mesure",
    segmentsIntro:
      "De l'étude d'ombrage au raccordement final de l'onduleur, avec exigence de rendement et de sécurité.",
    segments: [
      {
        title: "Solaire Résidentiel",
        items: [
          "Dimensionnement adapté à votre profil de consommation",
          "Fixation sécurisée sur tuiles céramiques ou toits métalliques",
          "Suivi de la production sur smartphone",
          "Protection CC/CA complète au tableau",
        ],
        ctaLabel: "Demander pour logement",
        whatsappText:
          "Bonjour ! Je souhaite un devis pour une installation solaire résidentielle.",
      },
      {
        title: "Commercial et Industriel",
        items: [
          "Installations de forte puissance pour entreprises et entrepôts",
          "Exploitation optimale pendant les heures d'activité diurnes",
          "Structures adaptées aux toitures plates ou inclinées",
          "Retour sur investissement prévisible et maîtrisé",
        ],
        ctaLabel: "Demander pour entreprise",
        whatsappText:
          "Bonjour ! Je souhaite un devis pour une installation solaire commerciale.",
      },
      {
        title: "Maintenance et Extension",
        items: [
          "Nettoyage technique des modules photovoltaïques",
          "Contrôle des onduleurs, connexions et coffrets de protection",
          "Extension d'installations existantes",
          "Intégration de bornes de recharge pour véhicules électriques",
        ],
        ctaLabel: "Planifier un entretien",
        whatsappText:
          "Bonjour ! J'ai besoin d'un entretien ou d'une extension de système solaire.",
      },
    ],
    differentiatorsHeading: "Sécurité électrique et ingénierie photovoltaïque",
    differentiatorsIntro:
      "Intervenant également sur l'ensemble du réseau électrique, nous veillons à ce que l'installation du bâtiment soit parfaitement adaptée au solaire.",
    differentiators: [
      {
        title: "Dimensionnement réel",
        description: "Analyse de votre facture électrique et de la surface utile en toiture.",
      },
      {
        title: "Matériel certifié",
        description: "Panneaux et onduleurs couverts par la garantie constructeur.",
      },
      {
        title: "Mise à niveau du tableau",
        description: "Parafoudre et mise à la terre intégrés.",
      },
      {
        title: "Suivi après installation",
        description: "Assistance directe sur WhatsApp.",
      },
    ],
    faqHeading: "Questions fréquentes sur l'énergie solaire",
    faqIntro: "Réponses utiles avant de demander votre devis.",
    faqs: [
      {
        question: "Combien de temps dure l'installation d'un système résidentiel ?",
        answer:
          "Pour la plupart des habitations, la pose des panneaux, de l'onduleur et des protections est réalisée en 1 à 3 jours ouvrés.",
      },
      {
        question: "Le système fonctionne-t-il par temps nuageux ?",
        answer:
          "Oui. Les panneaux photovoltaïques continuent de produire grâce au rayonnement diffus par temps couvert, à un niveau moindre qu'en plein soleil.",
      },
      {
        question: "Quelles informations fournir pour obtenir un devis ?",
        answer:
          "Indiquez votre consommation mensuelle moyenne (en kWh ou montant de facture), le type de bien et votre localisation approximative via le formulaire ou WhatsApp.",
      },
    ],
  },
  {
    slug: "avac",
    number: "03",
    name: "CVC (Climatisation)",
    shortTitle: "CVC (Climatisation)",
    segmentLabel: "Climatisation, Chauffage et Ventilation",
    heroTitle: "CVC : Installation et Maintenance de Climatisation",
    heroIntro:
      "Confort thermique, air plus sain et consommation maîtrisée. Pose technique, nettoyage complet, recharge de fluide et maintenance préventive.",
    summary:
      "Installation technique, recharge de gaz, désinfection et maintenance préventive de climatisation.",
    image: "/img/AVAC.webp",
    imageAlt: "Technicien contrôlant les conduites et raccordements d'un système CVC",
    whatsappIntro:
      "Bonjour ! J'ai consulté le site d'Andreson Zeus et je souhaite un devis pour la climatisation (CVC).",
    quoteOption: "AVAC (Ar Condicionado)",
    problemsHeading: "Problèmes de climatisation que nous réglons",
    problemsIntro:
      "Un équipement non entretenu consomme davantage et accumule poussières et impuretés. Nous préservons la performance globale de votre installation.",
    problems: [
      {
        title: "L'appareil ne refroidit plus",
        description:
          "Recherche de fuites, test de pression à l'azote et recharge précise en fluide frigorigène.",
      },
      {
        title: "Mauvaises odeurs et allergies",
        description:
          "Nettoyage en profondeur des turbines, échangeurs et filtres pour assainir l'air.",
      },
      {
        title: "Fuites d'eau intérieures",
        description:
          "Débouchage des évacuations et correction de la pente et de l'isolation des liaisons.",
      },
      {
        title: "Consommation excessive",
        description:
          "Optimisation du rendement, lavage du groupe extérieur et ligne électrique dédiée.",
      },
    ],
    segmentsHeading: "Services de climatisation et CVC",
    segmentsIntro:
      "Intervention complète sur systèmes split, multisplit, cassette et gainables.",
    segments: [
      {
        title: "Installation Complète",
        items: [
          "Split mural, multisplit, console et cassette",
          "Tirage au vide des liaisons selon prescriptions fabricant",
          "Pré-équipement sur construction neuve ou rénovation",
          "Alimentation électrique dédiée et protégée",
        ],
        ctaLabel: "Demander une pose",
        whatsappText:
          "Bonjour ! Je souhaite un devis pour l'installation d'une climatisation.",
      },
      {
        title: "Désinfection et Préventif",
        items: [
          "Nettoyage complet avec bâche de protection sans salissure",
          "Traitement bactéricide adapté des échangeurs",
          "Lavage de l'unité extérieure",
          "Contrats périodiques pour bureaux et commerces",
        ],
        ctaLabel: "Planifier un nettoyage",
        whatsappText:
          "Bonjour ! Je souhaite planifier le nettoyage de ma climatisation.",
      },
      {
        title: "Dépannage et Recharge",
        items: [
          "Diagnostic électronique des cartes et sondes",
          "Détection de fuites et reprise des raccords",
          "Recharge R32 et R410A contrôlée par balance",
          "Dépose et repose lors de déménagements",
        ],
        ctaLabel: "Demander un dépannage",
        whatsappText:
          "Bonjour ! J'ai besoin d'une réparation ou d'une recharge de gaz pour ma climatisation.",
      },
    ],
    differentiatorsHeading: "Une pose technique qui préserve la garantie constructeur",
    differentiatorsIntro:
      "Nous respectons les exigences fabricants grâce à la pompe à vide, aux liaisons cuivre adaptées et à une alimentation électrique sécurisée.",
    differentiators: [
      {
        title: "Prise en charge rapide",
        description: "Prise de rendez-vous simple et rapide sur WhatsApp.",
      },
      {
        title: "Chantier propre",
        description: "Protection soignée de votre intérieur lors des perçages et entretiens.",
      },
      {
        title: "Raccordement électrique inclus",
        description: "Pose de la ligne et du disjoncteur dédiés si nécessaire.",
      },
      {
        title: "Contrôle complet",
        description: "Tests d'étanchéité, d'évacuation et de rendement thermique.",
      },
    ],
    faqHeading: "Questions fréquentes sur la climatisation",
    faqIntro: "Principales réponses sur l'installation et l'entretien CVC.",
    faqs: [
      {
        question: "À quelle fréquence faut-il nettoyer une climatisation ?",
        answer:
          "Dans un logement, un entretien préventif est conseillé tous les 6 à 12 mois ; dans les locaux professionnels très sollicités, tous les 3 à 6 mois.",
      },
      {
        question: "Aidez-vous à choisir la puissance adaptée à la pièce ?",
        answer:
          "Oui. Nous évaluons la surface, l'exposition solaire et le nombre d'occupants pour recommander la puissance optimale.",
      },
      {
        question: "Réalisez-vous le raccordement électrique avec la pose ?",
        answer:
          "Oui. Notre équipe prend en charge la liaison frigorifique ainsi que la ligne électrique dédiée depuis le tableau.",
      },
    ],
  },
  {
    slug: "pinturas",
    number: "04",
    name: "Peinture",
    shortTitle: "Peinture",
    segmentLabel: "Résidentiel · Commercial · Industriel",
    heroTitle: "Peinture Résidentielle, Commerciale et Industrielle Soignée",
    heroIntro:
      "Préparation rigoureuse des supports, peinture intérieure et extérieure, imperméabilisation et protection du mobilier pour rénover sans contrainte.",
    summary:
      "Préparation des supports, peinture intérieure et extérieure, imperméabilisation et finitions propres.",
    image: "/img/pintura.webp",
    imageAlt: "Peintre réalisant une finition intérieure soignée près du plafond",
    objectPosition: "object-top",
    whatsappIntro:
      "Bonjour ! J'ai consulté le site d'Andreson Zeus et je souhaite un devis pour des travaux de peinture.",
    quoteOption: "Pinturas",
    problemsHeading: "Problèmes traités sur vos murs et façades",
    problemsIntro:
      "Une peinture durable repose d'abord sur une préparation de support soignée pour assurer tenue, uniformité et protection contre l'humidité.",
    problems: [
      {
        title: "Humidité et moisissures",
        description:
          "Traitement antifongique, grattage des zones friables et peintures lessivables et imperméables.",
      },
      {
        title: "Fissures et écaillages",
        description:
          "Rebouchage à l'enduit adapté, ponçage fin et application d'une sous-couche d'accroche.",
      },
      {
        title: "Façades exposées",
        description:
          "Peintures acryliques et élastomères résistantes au soleil et aux intempéries.",
      },
      {
        title: "Rénovation rapide",
        description:
          "Organisation méthodique avec protection intégrale des sols, plinthes et meubles.",
      },
    ],
    segmentsHeading: "Prestations de peinture par secteur",
    segmentsIntro:
      "Intervention adaptée aux logements occupés, commerces en activité et sites industriels.",
    segments: [
      {
        title: "Peinture Résidentielle",
        items: [
          "Appartements, maisons, séjours, chambres et plafonds",
          "Rebouchage, enduit et ponçage maîtrisé",
          "Mise en peinture des portes, cadres et plinthes",
          "Protection complète du mobilier et des sols",
        ],
        ctaLabel: "Demander pour logement",
        whatsappText:
          "Bonjour ! Je souhaite un devis pour une peinture résidentielle.",
      },
      {
        title: "Peinture Commerciale",
        items: [
          "Bureaux, boutiques, cliniques et restaurants",
          "Peintures lessivables à séchage rapide et faible odeur",
          "Horaires modulables pour ne pas gêner votre activité",
          "Rénovation de façades et devantures",
        ],
        ctaLabel: "Demander pour commerce",
        whatsappText:
          "Bonjour ! Je souhaite un devis pour une peinture commerciale.",
      },
      {
        title: "Peinture Industrielle",
        items: [
          "Entrepôts, ateliers, garages et locaux techniques",
          "Résines époxy et marquage au sol",
          "Traitement anticorrosion des charpentes métalliques",
          "Revêtements à haute résistance mécanique",
        ],
        ctaLabel: "Demander pour industrie",
        whatsappText:
          "Bonjour ! Je souhaite un devis pour une peinture industrielle.",
      },
    ],
    differentiatorsHeading: "Soin à chaque couche, respect de votre espace",
    differentiatorsIntro:
      "Nous vous restituons des pièces propres, prêtes à vivre et finies avec régularité sur murs, plafonds et façades.",
    differentiators: [
      {
        title: "Protection et propreté",
        description: "Bâches et rubans de masquage sur sols, plinthes et mobilier.",
      },
      {
        title: "Peintures durables",
        description: "Produits sélectionnés pour leur pouvoir couvrant et leur tenue.",
      },
      {
        title: "Délais respectés",
        description: "Planning clair du devis jusqu'à la réception des travaux.",
      },
      {
        title: "Service coordonné",
        description: "Peut être associé à l'électricité et à la climatisation sur un même chantier.",
      },
    ],
    faqHeading: "Questions fréquentes sur la peinture",
    faqIntro: "Réponses utiles avant de demander votre devis.",
    faqs: [
      {
        question: "Le devis inclut-il la main-d'œuvre et les fournitures ?",
        answer:
          "Nous pouvons établir le devis uniquement pour la main-d'œuvre ou tout compris avec peintures, enduits et protections, selon votre préférence.",
      },
      {
        question: "Effectuez-vous les reprises d'enduit avant de peindre ?",
        answer:
          "Oui. Nous réparons fissures, trous, zones écaillées et traces d'humidité avant l'application des couches de finition.",
      },
      {
        question: "Est-il possible de peindre un logement meublé ?",
        answer:
          "Oui. Nous protégeons soigneusement meubles, sols et équipements et intervenons pièce par pièce pour limiter la gêne.",
      },
    ],
  },
];

const servicesByLocale: Record<Locale, readonly ServiceDetail[]> = {
  pt: servicesPt,
  en: servicesEn,
  es: servicesEs,
  fr: servicesFr,
};

export const servicesData = servicesPt;

export function getServicesData(locale: Locale = "pt"): readonly ServiceDetail[] {
  return servicesByLocale[locale];
}

export function getServiceBySlug(
  slug: string,
  locale: Locale = "pt"
): ServiceDetail | undefined {
  return servicesByLocale[locale].find((service) => service.slug === slug);
}
