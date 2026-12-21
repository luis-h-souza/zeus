import type { Locale } from "./config";

export interface UiDictionary {
  readonly site: {
    readonly tagline: string;
    readonly slogan: string;
    readonly description: string;
    readonly schedule: string;
    readonly footerCopyright: string;
    readonly developedBy: string;
    readonly nifLabel: string;
  };
  readonly nav: {
    readonly ariaMain: string;
    readonly ariaFooter: string;
    readonly ariaBreadcrumb: string;
    readonly openMenu: string;
    readonly skipToContent: string;
    readonly backToTop: string;
    readonly backHomeAria: string;
    readonly home: string;
    readonly services: string;
    readonly about: string;
    readonly portfolio: string;
    readonly contact: string;
    readonly privacy: string;
    readonly requestQuote: string;
    readonly languageLabel: string;
  };
  readonly hero: {
    readonly eyebrowSuffix: string;
    readonly intro: string;
    readonly primaryCta: string;
    readonly secondaryCta: string;
    readonly bottomLeft: string;
  };
  readonly servicesSection: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly intro: string;
    readonly cardCta: string;
    readonly viewAllCta: string;
  };
  readonly aboutFeature: {
    readonly imageAlt: string;
    readonly eyebrow: string;
    readonly heading: string;
    readonly intro: string;
    readonly pillars: readonly { title: string; description: string }[];
    readonly proposalCta: string;
    readonly whatsappCta: string;
  };
  readonly portfolioHome: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly intro: string;
    readonly sideHeading: string;
    readonly sideIntro: string;
    readonly sideCta: string;
    readonly viewAllCta: string;
  };
  readonly budgetSteps: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly intro: string;
    readonly steps: readonly { title: string; description: string }[];
  };
  readonly closingCta: {
    readonly eyebrowPrefix: string;
    readonly heading: string;
    readonly intro: string;
    readonly whatsappCta: string;
    readonly formCta: string;
    readonly callPrefix: string;
    readonly emailPrefix: string;
  };
  readonly whatsappFloat: {
    readonly ariaLabel: string;
    readonly defaultMessage: string;
  };
  readonly servicesIndexPage: {
    readonly title: string;
    readonly description: string;
    readonly heroEyebrow: string;
    readonly heroTitle: string;
    readonly heroIntro: string;
    readonly sectionEyebrow: string;
    readonly sectionHeading: string;
    readonly sectionIntro: string;
    readonly viewDetailsCta: string;
    readonly requestQuoteCta: string;
  };
  readonly serviceDetailPage: {
    readonly heroWhatsappCta: string;
    readonly heroFormCta: string;
    readonly problemsEyebrow: string;
    readonly segmentsEyebrow: string;
    readonly guaranteesEyebrow: string;
    readonly quoteHeadingPrefix: string;
    readonly quoteIntro: string;
  };
  readonly aboutPage: {
    readonly title: string;
    readonly description: string;
    readonly heroEyebrow: string;
    readonly heroTitle: string;
    readonly heroIntro: string;
    readonly heroWhatsappCta: string;
    readonly heroPortfolioCta: string;
    readonly whatsappGreeting: string;
    readonly storyHeading: string;
    readonly storyParagraph1: string;
    readonly storyParagraph2: string;
    readonly storyCta: string;
    readonly mainImageAlt: string;
    readonly detailImageAlt: string;
    readonly pillarsEyebrow: string;
    readonly pillarsHeading: string;
    readonly pillars: readonly { title: string; description: string }[];
    readonly audiencesEyebrow: string;
    readonly audiencesHeading: string;
    readonly audiencesIntro: string;
    readonly audiences: readonly { title: string; description: string }[];
  };
  readonly portfolioPage: {
    readonly title: string;
    readonly description: string;
    readonly heroEyebrow: string;
    readonly heroTitle: string;
    readonly heroIntro: string;
    readonly heroCta: string;
    readonly whatsappGreeting: string;
    readonly filterAriaLabel: string;
    readonly cardCta: string;
  };
  readonly contactPage: {
    readonly title: string;
    readonly description: string;
    readonly heroEyebrow: string;
    readonly heroTitle: string;
    readonly heroIntro: string;
    readonly quoteHeading: string;
    readonly quoteIntro: string;
    readonly imageAriaLabel: string;
    readonly imageAlt: string;
    readonly locationHeading: string;
    readonly locationNote: string;
    readonly areaLabel: string;
  };
  readonly quoteSection: {
    readonly eyebrow: string;
    readonly defaultHeading: string;
    readonly defaultIntro: string;
    readonly channelsHeading: string;
    readonly phoneLabel: string;
    readonly emailLabel: string;
    readonly segmentsLabel: string;
    readonly segmentsValue: string;
    readonly directWhatsappCta: string;
    readonly shortcutsHeading: string;
    readonly formHeading: string;
    readonly formNote: string;
    readonly nameLabel: string;
    readonly namePlaceholder: string;
    readonly phoneFieldLabel: string;
    readonly serviceLabel: string;
    readonly servicePlaceholder: string;
    readonly propertyLabel: string;
    readonly propertyOptions: readonly { value: string; label: string }[];
    readonly detailsLabel: string;
    readonly detailsPlaceholder: string;
    readonly consentPrefix: string;
    readonly consentLink: string;
    readonly errorMessage: string;
    readonly previewLabel: string;
    readonly submitButton: string;
    readonly waGreeting: string;
    readonly waFieldName: string;
    readonly waFieldPhone: string;
    readonly waFieldService: string;
    readonly waFieldProperty: string;
    readonly waFieldDetails: string;
    readonly shortcuts: readonly { label: string; waMessage: string }[];
  };
  readonly privacyPage: {
    readonly title: string;
    readonly description: string;
    readonly heroEyebrow: string;
    readonly heroTitle: string;
    readonly heroIntroPrefix: string;
    readonly sections: readonly {
      readonly title: string;
      readonly bodyBeforeEmail?: string;
      readonly bodyAfterEmail?: string;
      readonly bodyBeforePhone?: string;
      readonly bodyAfterPhone?: string;
      readonly bodyBeforeNif?: string;
      readonly bodyAfterNif?: string;
      readonly body?: string;
      readonly link?: { readonly text: string; readonly href: string };
      readonly linkText?: string;
    }[];
  };
  readonly notFound: {
    readonly code: string;
    readonly title: string;
    readonly intro: string;
    readonly homeCta: string;
    readonly servicesCta: string;
    readonly contactCta: string;
    readonly languageTitle: string;
  };
}

export const ui: Record<Locale, UiDictionary> = {
  pt: {
    notFound: {
      code: "404",
      title: "Página não encontrada",
      intro: "A página que procura não existe ou foi movida. Utilize os links abaixo para continuar.",
      homeCta: "Voltar ao início",
      servicesCta: "Ver serviços",
      contactCta: "Falar connosco",
      languageTitle: "Prefere outro idioma?",
    },
    site: {
      tagline: "Soluções em Tecnologia",
      slogan: "Qualidade, segurança e confiança em um só lugar.",
      description:
        "Instalações elétricas, energia solar fotovoltaica, AVAC e pinturas em geral para imóveis residenciais, comerciais e industriais em Portugal. Empresa sediada em Barreiro, no distrito de Setúbal, a servir toda a Área Metropolitana de Lisboa.",
      schedule: "Atendimento 24 horas",
      footerCopyright: "Todos os direitos reservados.",
      developedBy: "Desenvolvido por",
      nifLabel: "NIF",
    },
    nav: {
      ariaMain: "Navegação principal",
      ariaFooter: "Navegação do rodapé",
      ariaBreadcrumb: "Navegação estrutural",
      openMenu: "Abrir menu de navegação",
      skipToContent: "Saltar para o conteúdo",
      backToTop: "Voltar ao topo",
      backHomeAria: "voltar ao início",
      home: "Início",
      services: "Serviços",
      about: "Sobre nós",
      portfolio: "Portfólio",
      contact: "Contacto",
      privacy: "Política de privacidade",
      requestQuote: "Solicitar orçamento",
      languageLabel: "Idioma",
    },
    hero: {
      eyebrowSuffix: "Residencial, Comercial e Industrial",
      intro:
        "Instalações elétricas, energia solar fotovoltaica, AVAC e pinturas em Portugal com equipa qualificada e orçamento rápido pelo WhatsApp.",
      primaryCta: "Solicitar orçamento",
      secondaryCta: "Conhecer os serviços",
      bottomLeft: "O seu projeto em boas mãos",
    },
    servicesSection: {
      eyebrow: "Áreas de atuação",
      heading: "Os nossos serviços especializados",
      intro:
        "Soluções técnicas completas para residências, comércios e indústrias. Consulte cada especialidade ou peça um orçamento personalizado.",
      cardCta: "Saiba mais",
      viewAllCta: "Ver todos os serviços",
    },
    aboutFeature: {
      imageAlt: "Painel elétrico industrial e comercial montado com precisão técnica",
      eyebrow: "Sobre a Andreson Zeus",
      heading: "Qualidade técnica e atendimento rápido 24h.",
      intro:
        "A Andreson Zeus — Soluções em Tecnologia reúne especialistas em elétrica, energia solar, climatização AVAC e pinturas num único contacto, do diagnóstico à entrega final.",
      pillars: [
        {
          title: "Serviço de Qualidade",
          description: "Materiais certificados e acabamento técnico pensado para durar.",
        },
        {
          title: "Segurança em Primeiro Lugar",
          description: "Instalações dimensionadas conforme as normas técnicas vigentes.",
        },
        {
          title: "Compromisso com o Cliente",
          description: "Prazos cumpridos, orçamento claro e respeito pelo espaço.",
        },
        {
          title: "Equipa Qualificada",
          description: "Técnicos experientes para obras residenciais, comerciais e industriais.",
        },
      ],
      proposalCta: "Conhecer a nossa proposta",
      whatsappCta: "Falar no WhatsApp",
    },
    portfolioHome: {
      eyebrow: "Portfólio",
      heading: "Trabalhos executados pela equipa",
      intro:
        "Registos de intervenções nas quatro especialidades da Andreson Zeus, com atenção ao detalhe técnico e à limpeza do espaço.",
      sideHeading: "Da instalação elétrica à climatização, tudo num único parceiro técnico.",
      sideIntro:
        "Cada obra segue planeamento claro, materiais adequados ao ambiente e verificação final de funcionamento antes da entrega.",
      sideCta: "Solicitar orçamento semelhante",
      viewAllCta: "Ver portfólio completo",
    },
    budgetSteps: {
      eyebrow: "Passo a passo",
      heading: "Como funciona o orçamento?",
      intro: "Quatro passos simples do pedido inicial até à proposta para a sua obra.",
      steps: [
        {
          title: "Escolha o serviço",
          description: "Elétrica, energia solar, AVAC ou pinturas conforme a necessidade.",
        },
        {
          title: "Indique o contexto",
          description: "Informe o tipo de imóvel e descreva brevemente o serviço.",
        },
        {
          title: "Envie pelo WhatsApp",
          description: "Inicie o contacto direto para agilizar o diagnóstico ou visita.",
        },
        {
          title: "Avaliação e proposta",
          description: "A nossa equipa analisa o pedido e apresenta o orçamento.",
        },
      ],
    },
    closingCta: {
      eyebrowPrefix: "Contacto direto",
      heading: "Solicite o seu orçamento sem complicações.",
      intro:
        "Fale diretamente com a nossa equipa técnica em Portugal para avaliar o seu imóvel residencial, comercial ou industrial.",
      whatsappCta: "Conversar no WhatsApp",
      formCta: "Formulário de orçamento",
      callPrefix: "Ligar",
      emailPrefix: "Ou envie mensagem para",
    },
    whatsappFloat: {
      ariaLabel: "Solicitar orçamento pelo WhatsApp",
      defaultMessage: "Olá! Acedi ao site da Andreson Zeus e gostaria de solicitar um orçamento.",
    },
    servicesIndexPage: {
      title: "Serviços",
      description:
        "Conheça os serviços técnicos da Andreson Zeus em Portugal: instalações elétricas, energia solar fotovoltaica, AVAC e pinturas.",
      heroEyebrow: "Especialidades técnicas",
      heroTitle: "Soluções completas para o seu imóvel.",
      heroIntro:
        "Conheça em detalhe as quatro áreas de atuação da Andreson Zeus para projetos residenciais, comerciais e industriais.",
      sectionEyebrow: "Os nossos serviços",
      sectionHeading: "Escolha a especialidade ideal para a sua obra.",
      sectionIntro:
        "Cada área conta com diagnóstico técnico, execução cuidada e contacto direto pelo WhatsApp para esclarecer dúvidas e pedir orçamento.",
      viewDetailsCta: "Ver detalhes do serviço",
      requestQuoteCta: "Pedir orçamento",
    },
    serviceDetailPage: {
      heroWhatsappCta: "Orçamento no WhatsApp",
      heroFormCta: "Preencher formulário",
      problemsEyebrow: "Diagnóstico técnico",
      segmentsEyebrow: "Âmbito de atuação",
      guaranteesEyebrow: "Garantia técnica",
      quoteHeadingPrefix: "Solicite o seu orçamento de",
      quoteIntro:
        "Envie os detalhes do seu pedido diretamente para o nosso WhatsApp com os dados organizados.",
    },
    aboutPage: {
      title: "Sobre nós",
      description:
        "Conheça a Andreson Zeus — Soluções em Tecnologia, com sede em Barreiro no distrito de Setúbal e a servir toda a Área Metropolitana de Lisboa: equipa multidisciplinar em elétrica, energia solar, AVAC e pinturas.",
      heroEyebrow: "Sobre nós",
      heroTitle: "Soluções técnicas integradas com foco em confiança.",
      heroIntro:
        "A Andreson Zeus — Soluções em Tecnologia reúne especialistas em instalações elétricas, energia solar, climatização AVAC e pinturas para atender projetos residenciais, comerciais e industriais num só lugar.",
      heroWhatsappCta: "Falar com a equipa",
      heroPortfolioCta: "Ver portfólio",
      whatsappGreeting:
        "Olá! Acedi à página Sobre da Andreson Zeus e gostaria de solicitar um orçamento.",
      storyHeading: "O seu projeto técnico acompanhado do início à entrega.",
      storyParagraph1:
        "Reunimos num único parceiro técnico com sede em Barreiro as quatro frentes mais críticas para a eficiência e conservação de um imóvel: instalações elétricas, energia solar fotovoltaica, climatização AVAC e pinturas, em todo o distrito de Setúbal e na Área Metropolitana de Lisboa.",
      storyParagraph2:
        "Isso permite coordenar prazos sem conflitos entre equipas, manter um padrão consistente de segurança e oferecer comunicação direta do primeiro contacto até à conclusão da obra.",
      storyCta: "Conhecer os serviços",
      mainImageAlt: "Painel elétrico técnico montado pela equipa Andreson Zeus",
      detailImageAlt: "Instalação de painéis fotovoltaicos sobre cobertura",
      pillarsEyebrow: "Compromisso técnico",
      pillarsHeading: "Os nossos pilares de atuação",
      pillars: [
        {
          title: "Qualidade técnica",
          description:
            "Materiais certificados e execução cuidadosa para evitar retrabalhos e falhas futuras.",
        },
        {
          title: "Segurança normativa",
          description:
            "Proteção elétrica, ligação à terra e dimensionamento rigoroso em cada instalação.",
        },
        {
          title: "Atendimento 24h",
          description:
            "Prontidão para emergências elétricas e agendamentos ágeis pelo WhatsApp.",
        },
        {
          title: "Compromisso real",
          description:
            "Transparência nos prazos, orçamento claro e respeito total pelo imóvel do cliente.",
        },
      ],
      audiencesEyebrow: "Segmentos",
      audiencesHeading: "Quem atendemos",
      audiencesIntro:
        "Uma única equipa multidisciplinar preparada para diferentes escalas de projeto.",
      audiences: [
        {
          title: "Clientes Residenciais",
          description:
            "Reparações elétricas, energia solar para poupança na fatura, instalação de ar condicionado e pinturas completas sem sujidade.",
        },
        {
          title: "Empresas e Comércios",
          description:
            "Manutenção preventiva, iluminação de montras, climatização de escritórios e renovação de fachadas com agilidade.",
        },
        {
          title: "Setor Industrial",
          description:
            "Quadros elétricos de carga, infraestrutura com caminhos de cabos, sistemas solares de grande porte e pintura técnica.",
        },
      ],
    },
    portfolioPage: {
      title: "Portfólio de Trabalhos Realizados",
      description:
        "Explore projetos e serviços executados pela Andreson Zeus em instalações elétricas, energia solar, AVAC e pinturas.",
      heroEyebrow: "Portfólio",
      heroTitle: "Trabalhos realizados",
      heroIntro:
        "Explore intervenções técnicas de instalações elétricas, energia solar, climatização AVAC e pinturas com o padrão Andreson Zeus.",
      heroCta: "Pedir orçamento",
      whatsappGreeting:
        "Olá! Vi o portfólio da Andreson Zeus e gostaria de solicitar um orçamento.",
      filterAriaLabel: "Filtrar projetos por categoria",
      cardCta: "Solicitar serviço semelhante",
    },
    contactPage: {
      title: "Contacto e Solicitação de Orçamento",
      description:
        "Entre em contacto com a Andreson Zeus, com sede em Barreiro no distrito de Setúbal, pelo WhatsApp, telefone ou formulário de orçamento. Servimos toda a Área Metropolitana de Lisboa.",
      heroEyebrow: "Estamos disponíveis",
      heroTitle: "Fale com a Andreson Zeus",
      heroIntro:
        "Atendimento comercial ágil pelo WhatsApp e suporte técnico 24 horas para emergências elétricas em Barreiro e em toda a Área Metropolitana de Lisboa.",
      quoteHeading: "Será um gosto ajudar no seu projeto.",
      quoteIntro:
        "Utilize os canais diretos ou preencha o formulário ao lado para gerar a sua mensagem pronta para o WhatsApp.",
      imageAriaLabel: "Equipa técnica em execução",
      imageAlt: "Instalação elétrica executada com organização pela Andreson Zeus",
        locationHeading: "Onde estamos",
        locationNote: "Sede em Barreiro, no distrito de Setúbal.",
        areaLabel: "Área de serviço",
    },
    quoteSection: {
      eyebrow: "Orçamento rápido",
      defaultHeading: "Solicite o seu orçamento pelo WhatsApp",
      defaultIntro:
        "Preencha os campos abaixo para gerar a sua solicitação formatada diretamente no WhatsApp.",
      channelsHeading: "Canais de atendimento",
      phoneLabel: "Telemóvel / WhatsApp",
      emailLabel: "E-mail comercial",
      segmentsLabel: "Segmentos",
      segmentsValue: "Residencial, Comercial e Industrial",
      directWhatsappCta: "Conversar direto no WhatsApp",
      shortcutsHeading: "Atalho por serviço no WhatsApp",
      formHeading: "Formulário de orçamento",
      formNote:
        "Os dados são formatados localmente no seu navegador para iniciar a conversa no WhatsApp.",
      nameLabel: "Nome",
      namePlaceholder: "O seu nome completo",
      phoneFieldLabel: "Telemóvel / WhatsApp",
      serviceLabel: "Serviço desejado",
      servicePlaceholder: "Selecione um serviço",
      propertyLabel: "Tipo de imóvel",
      propertyOptions: [
        { value: "Residencial", label: "Residencial" },
        { value: "Comercial", label: "Comercial" },
        { value: "Industrial", label: "Industrial" },
      ],
      detailsLabel: "Descrição da necessidade",
      detailsPlaceholder: "Descreva o serviço, localidade em Portugal e urgência...",
      consentPrefix:
        "Concordo em enviar os meus dados para atendimento comercial via WhatsApp conforme a",
      consentLink: "Política de Privacidade",
      errorMessage:
        "Por favor, preencha os campos obrigatórios e aceite a Política de Privacidade.",
      previewLabel: "Mensagem pronta para WhatsApp:",
      submitButton: "Enviar pedido no WhatsApp",
      waGreeting:
        "Olá! Acedi ao site da Andreson Zeus e gostaria de solicitar um orçamento.",
      waFieldName: "Nome",
      waFieldPhone: "Telemóvel",
      waFieldService: "Serviço",
      waFieldProperty: "Imóvel",
      waFieldDetails: "Necessidade",
      shortcuts: [
        {
          label: "Instalações Elétricas",
          waMessage: "Olá! Gostaria de orçamento para instalações elétricas.",
        },
        {
          label: "Energia Solar",
          waMessage: "Olá! Gostaria de orçamento para energia solar.",
        },
        {
          label: "AVAC (Ar Condicionado)",
          waMessage: "Olá! Gostaria de orçamento para AVAC.",
        },
        {
          label: "Pinturas",
          waMessage: "Olá! Gostaria de orçamento para pinturas.",
        },
      ],
    },
    privacyPage: {
      title: "Política de Privacidade",
      description:
        "Transparência sobre como os seus dados são utilizados ao solicitar um orçamento na Andreson Zeus — Soluções em Tecnologia.",
      heroEyebrow: "Informação legal",
      heroTitle: "Política de Privacidade",
      heroIntroPrefix:
        "Transparência sobre como os seus dados são utilizados ao solicitar um orçamento na",
      sections: [
        {
          title: "1. Dados recolhidos no formulário",
          body: "Ao preencher o formulário de orçamento (nome, telemóvel, serviço pretendido, tipo de imóvel e descrição da necessidade), o site não armazena esses dados em base de dados própria. As informações são formatadas localmente no seu navegador para abrir uma conversa direta no WhatsApp iniciada por si.",
        },
        {
          title: "2. Finalidade da utilização",
          bodyBeforeEmail:
            "Os dados enviados voluntariamente por WhatsApp ou e-mail (",
          bodyAfterEmail:
            ") são utilizados exclusivamente para responder ao seu pedido, agendar visitas técnicas, elaborar orçamentos e prestar suporte aos serviços contratados.",
        },
        {
          title: "3. Partilha e segurança",
          body: "A Andreson Zeus não vende, aluga nem partilha os seus dados de contacto com terceiros para fins publicitários. Toda a comunicação decorre em ambiente encriptado (HTTPS e plataforma WhatsApp).",
        },
        {
          title: "4. Direitos do titular e contacto",
          bodyBeforePhone:
            "Pode solicitar a atualização ou eliminação do seu histórico de atendimento a qualquer momento através do e-mail ou pelo telemóvel/WhatsApp ",
          bodyAfterPhone: ".",
          bodyBeforeNif: " O responsável pelo tratamento de dados é a Andreson Zeus — Soluções em Tecnologia, com sede em Rua Alto do Pinheiro, N.º 3, 2830-130 Barreiro, NIF ",
          bodyAfterNif: "."
        },
        {
          title: "5. Enquadramento legal",
          body: "O tratamento dos dados pessoais rege-se pela Lei n.º 41/2004, de 18 de agosto (lei de proteção de dados pessoais) e, na medida aplicável, pelo Regulamento (UE) 2016/679 do Parlamento Europeu e do Conselho (RGPD). Os fundamentos de licitude são a execução de contrato, o consentimento, o legítimo interesse e o cumprimento de obrigações legais.",
        },
        {
          title: "6. Conservação dos dados",
          body: "Os contactos comerciais são conservados durante o período necessário à resposta ao pedido e à prossecução da relação contratual, sem prejuízo dos prazos legais de conservação aplicáveis.",
        },
        {
          title: "7. Livro de Reclamações",
          body: "De acordo com o Decreto-Lei n.º 24/2016, de 26 de fevereiro, existe o Livro de Reclamações, disponível em ",
          link: { text: "www.livroreclamacoes.pt", href: "https://www.livroreclamacoes.pt" },
          linkText: ". Pode também enviar a sua reclamação para a morada, e-mail ou telefone indicados na página de contacto.",
        },
        {
          title: "8. Cookies",
          body: "Este site não utiliza cookies de publicidade, de profiling nem de terceiros. O formulário de orçamento funciona inteiramente no seu navegador: os dados são formatados localmente e enviados apenas por WhatsApp, por iniciativa sua. Se forem introduzidas ferramentas de análise estatística, esta política será atualizada.",
        },
      ],
    },
  },
  en: {
    notFound: {
      code: "404",
      title: "Page not found",
      intro: "The page you are looking for does not exist or has been moved. Use the links below to continue.",
      homeCta: "Back to home",
      servicesCta: "View services",
      contactCta: "Contact us",
      languageTitle: "Prefer another language?",
    },
    site: {
      tagline: "Solutions in Technology",
      slogan: "Quality, safety, and trust in one place.",
      description:
        "Electrical installations, solar photovoltaic energy, HVAC, and painting services for residential, commercial, and industrial properties in Portugal. Based in Barreiro, in the Setúbal district, and serving the whole Lisbon Metropolitan Area.",
      schedule: "24/7 Support",
      footerCopyright: "All rights reserved.",
      developedBy: "Developed by",
      nifLabel: "VAT No.",
    },
    nav: {
      ariaMain: "Main navigation",
      ariaFooter: "Footer navigation",
      ariaBreadcrumb: "Breadcrumb",
      openMenu: "Open navigation menu",
      skipToContent: "Skip to content",
      backToTop: "Back to top",
      backHomeAria: "back to home",
      home: "Home",
      services: "Services",
      about: "About us",
      portfolio: "Portfolio",
      contact: "Contact",
      privacy: "Privacy Policy",
      requestQuote: "Request a quote",
      languageLabel: "Language",
    },
    hero: {
      eyebrowSuffix: "Residential, Commercial & Industrial",
      intro:
        "Electrical installations, solar photovoltaic energy, HVAC, and painting in Portugal with a qualified team and fast WhatsApp quotes.",
      primaryCta: "Request a quote",
      secondaryCta: "Explore services",
      bottomLeft: "Your project in safe hands",
    },
    servicesSection: {
      eyebrow: "Areas of expertise",
      heading: "Our specialized services",
      intro:
        "Complete technical solutions for homes, businesses, and industrial facilities across Portugal. Explore each service or request a tailored quote.",
      cardCta: "Learn more",
      viewAllCta: "View all services",
    },
    aboutFeature: {
      imageAlt: "Industrial and commercial electrical panel assembled with technical precision",
      eyebrow: "About Andreson Zeus",
      heading: "Technical quality and fast 24/7 support.",
      intro:
        "Andreson Zeus — Soluções em Tecnologia brings together specialists in electrical systems, solar energy, HVAC climate control, and painting under a single point of contact, from diagnosis to final handover.",
      pillars: [
        {
          title: "Quality Service",
          description: "Certified materials and technical finishes built to last.",
        },
        {
          title: "Safety First",
          description: "Installations sized and built in full compliance with safety standards.",
        },
        {
          title: "Client Commitment",
          description: "Clear timelines, transparent quotes, and respect for your property.",
        },
        {
          title: "Qualified Team",
          description: "Experienced technicians for residential, commercial, and industrial works.",
        },
      ],
      proposalCta: "Discover our approach",
      whatsappCta: "Chat on WhatsApp",
    },
    portfolioHome: {
      eyebrow: "Portfolio",
      heading: "Work completed by our team",
      intro:
        "Highlights across all four Andreson Zeus disciplines, delivered with technical precision and a clean workspace.",
      sideHeading: "From electrical systems to climate control, one technical partner.",
      sideIntro:
        "Every project follows clear planning, materials suited to the environment, and thorough final testing before handover.",
      sideCta: "Request a similar quote",
      viewAllCta: "View full portfolio",
    },
    budgetSteps: {
      eyebrow: "Step by step",
      heading: "How does quoting work?",
      intro: "Four simple steps from your initial request to a tailored technical proposal.",
      steps: [
        {
          title: "Choose the service",
          description: "Electrical, solar energy, HVAC, or painting based on your needs.",
        },
        {
          title: "Share your context",
          description: "Select the property type and briefly describe the work required.",
        },
        {
          title: "Send via WhatsApp",
          description: "Start direct contact to speed up assessment or schedule a visit.",
        },
        {
          title: "Review & proposal",
          description: "Our team evaluates the scope and delivers a clear quote.",
        },
      ],
    },
    closingCta: {
      eyebrowPrefix: "Direct contact",
      heading: "Request your quote without hassle.",
      intro:
        "Speak directly with our technical team in Portugal to assess your residential, commercial, or industrial property.",
      whatsappCta: "Chat on WhatsApp",
      formCta: "Quote form",
      callPrefix: "Call",
      emailPrefix: "Or send an email to",
    },
    whatsappFloat: {
      ariaLabel: "Request a quote on WhatsApp",
      defaultMessage:
        "Hello! I visited the Andreson Zeus website and would like to request a quote.",
    },
    servicesIndexPage: {
      title: "Services",
      description:
        "Explore Andreson Zeus technical services in Portugal: electrical installations, solar photovoltaic energy, HVAC, and painting.",
      heroEyebrow: "Technical specialties",
      heroTitle: "Complete solutions for your property.",
      heroIntro:
        "Learn more about the four core specialties of Andreson Zeus for residential, commercial, and industrial projects in Portugal.",
      sectionEyebrow: "Our services",
      sectionHeading: "Choose the right specialty for your project.",
      sectionIntro:
        "Every area includes technical diagnosis, careful execution, and direct WhatsApp contact to answer questions and request a quote.",
      viewDetailsCta: "View service details",
      requestQuoteCta: "Request a quote",
    },
    serviceDetailPage: {
      heroWhatsappCta: "Quote on WhatsApp",
      heroFormCta: "Fill out form",
      problemsEyebrow: "Technical diagnosis",
      segmentsEyebrow: "Scope of work",
      guaranteesEyebrow: "Technical guarantee",
      quoteHeadingPrefix: "Request a quote for",
      quoteIntro:
        "Send your request details directly to our WhatsApp in a clear, structured message.",
    },
    aboutPage: {
      title: "About us",
      description:
        "Meet Andreson Zeus — Soluções em Tecnologia, based in Barreiro in the Setúbal district and serving the whole Lisbon Metropolitan Area: a multidisciplinary team for electrical, solar energy, HVAC, and painting.",
      heroEyebrow: "About us",
      heroTitle: "Integrated technical solutions built on trust.",
      heroIntro:
        "Andreson Zeus — Soluções em Tecnologia brings together specialists in electrical installations, solar energy, HVAC, and painting to serve residential, commercial, and industrial projects in Portugal.",
      heroWhatsappCta: "Talk to our team",
      heroPortfolioCta: "View portfolio",
      whatsappGreeting:
        "Hello! I visited the About page on Andreson Zeus and would like to request a quote.",
      storyHeading: "Your technical project supported from start to handover.",
      storyParagraph1:
        "We bring together, based in Barreiro in the Setúbal district, a single technical partner for the four key pillars of property efficiency and maintenance: electrical installations, solar photovoltaic energy, HVAC climate control, and painting, across the whole Lisbon Metropolitan Area.",
      storyParagraph2:
        "This lets us coordinate schedules without friction between trades, maintain consistent safety standards, and provide direct communication from first contact to completion.",
      storyCta: "Explore services",
      mainImageAlt: "Technical electrical panel assembled by the Andreson Zeus team",
      detailImageAlt: "Solar photovoltaic panels installed on a roof",
      pillarsEyebrow: "Technical commitment",
      pillarsHeading: "Our core pillars",
      pillars: [
        {
          title: "Technical quality",
          description:
            "Certified materials and meticulous workmanship to prevent rework and future faults.",
        },
        {
          title: "Regulatory safety",
          description:
            "Electrical protection, grounding, and accurate sizing on every installation.",
        },
        {
          title: "24/7 availability",
          description:
            "Rapid response for electrical emergencies and easy WhatsApp scheduling.",
        },
        {
          title: "Genuine commitment",
          description:
            "Transparent timelines, clear pricing, and full care for the client's property.",
        },
      ],
      audiencesEyebrow: "Segments",
      audiencesHeading: "Who we serve",
      audiencesIntro:
        "A single multidisciplinary team ready for projects of every scale.",
      audiences: [
        {
          title: "Residential Clients",
          description:
            "Electrical repairs, solar energy to cut power bills, air conditioning installation, and spotless interior or exterior painting.",
        },
        {
          title: "Businesses & Retail",
          description:
            "Preventive maintenance, storefront lighting, office climate control, and fast facade refurbishment.",
        },
        {
          title: "Industrial Sector",
          description:
            "Power distribution panels, cable tray infrastructure, large-scale solar arrays, and technical coatings.",
        },
      ],
    },
    portfolioPage: {
      title: "Completed Projects Portfolio",
      description:
        "Explore projects completed by Andreson Zeus in electrical installations, solar energy, HVAC, and painting.",
      heroEyebrow: "Portfolio",
      heroTitle: "Completed work",
      heroIntro:
        "Explore electrical, solar energy, HVAC climate control, and painting work delivered to the Andreson Zeus technical standard.",
      heroCta: "Request a quote",
      whatsappGreeting:
        "Hello! I saw the Andreson Zeus portfolio and would like to request a quote.",
      filterAriaLabel: "Filter projects by category",
      cardCta: "Request similar service",
    },
    contactPage: {
      title: "Contact & Quote Request",
      description:
        "Contact Andreson Zeus in Barreiro, in the Setúbal district, via WhatsApp, phone, or our structured quote form. We serve the whole Lisbon Metropolitan Area.",
      heroEyebrow: "We are ready to help",
      heroTitle: "Contact Andreson Zeus",
      heroIntro:
        "Fast commercial support on WhatsApp and 24/7 technical assistance for electrical emergencies in Barreiro and across the Lisbon Metropolitan Area.",
      quoteHeading: "We will be glad to help with your project.",
      quoteIntro:
        "Use our direct channels or fill out the form alongside to generate a ready-to-send WhatsApp message.",
      imageAriaLabel: "Technical team at work",
      imageAlt: "Clean electrical installation carried out by Andreson Zeus",
        locationHeading: "Where we are",
        locationNote: "Headquarters in Barreiro, in the Setúbal district.",
        areaLabel: "Service area",
    },
    quoteSection: {
      eyebrow: "Fast quote",
      defaultHeading: "Request your quote via WhatsApp",
      defaultIntro:
        "Fill in the fields below to generate your formatted request directly on WhatsApp.",
      channelsHeading: "Contact channels",
      phoneLabel: "Phone / WhatsApp",
      emailLabel: "Commercial email",
      segmentsLabel: "Segments",
      segmentsValue: "Residential, Commercial & Industrial",
      directWhatsappCta: "Chat directly on WhatsApp",
      shortcutsHeading: "WhatsApp shortcut by service",
      formHeading: "Quote request form",
      formNote:
        "Your details are formatted locally in your browser to open a direct WhatsApp chat.",
      nameLabel: "Name",
      namePlaceholder: "Your full name",
      phoneFieldLabel: "Phone / WhatsApp",
      serviceLabel: "Desired service",
      servicePlaceholder: "Select a service",
      propertyLabel: "Property type",
      propertyOptions: [
        { value: "Residential", label: "Residential" },
        { value: "Commercial", label: "Commercial" },
        { value: "Industrial", label: "Industrial" },
      ],
      detailsLabel: "Project description",
      detailsPlaceholder: "Describe the service, location in Portugal, and urgency...",
      consentPrefix:
        "I agree to send my details for commercial contact via WhatsApp in accordance with the",
      consentLink: "Privacy Policy",
      errorMessage:
        "Please fill in all required fields and accept the Privacy Policy.",
      previewLabel: "Ready-to-send WhatsApp message:",
      submitButton: "Send request on WhatsApp",
      waGreeting:
        "Hello! I visited the Andreson Zeus website and would like to request a quote.",
      waFieldName: "Name",
      waFieldPhone: "Phone",
      waFieldService: "Service",
      waFieldProperty: "Property",
      waFieldDetails: "Details",
      shortcuts: [
        {
          label: "Electrical Installations",
          waMessage: "Hello! I would like a quote for electrical installations.",
        },
        {
          label: "Solar Energy",
          waMessage: "Hello! I would like a quote for solar energy.",
        },
        {
          label: "HVAC (Air Conditioning)",
          waMessage: "Hello! I would like a quote for HVAC services.",
        },
        {
          label: "Painting",
          waMessage: "Hello! I would like a quote for painting services.",
        },
      ],
    },
    privacyPage: {
      title: "Privacy Policy",
      description:
        "Transparency on how your data is handled when requesting a quote from Andreson Zeus — Soluções em Tecnologia.",
      heroEyebrow: "Legal information",
      heroTitle: "Privacy Policy",
      heroIntroPrefix:
        "Transparency on how your data is used when requesting a quote from",
      sections: [
        {
          title: "1. Data collected in the form",
          body: "When filling out the quote form (name, phone number, desired service, property type, and description), the website does not store this data in its own database. The details are formatted locally in your browser to open a direct WhatsApp conversation initiated by you.",
        },
        {
          title: "2. Purpose of use",
          bodyBeforeEmail: "Information voluntarily sent via WhatsApp or email (",
          bodyAfterEmail:
            ") is used exclusively to respond to your inquiry, schedule technical visits, prepare quotes, and support contracted services.",
        },
        {
          title: "3. Sharing and security",
          body: "Andreson Zeus does not sell, rent, or share your contact details with third parties for advertising purposes. All communication takes place over encrypted channels (HTTPS and the WhatsApp platform).",
        },
        {
          title: "4. Data subject rights and contact",
          bodyBeforePhone:
            "You may request updates or deletion of your service history at any time via email or by phone/WhatsApp at ",
          bodyAfterPhone: ".",
          bodyBeforeNif: " The data controller is Andreson Zeus — Soluções em Tecnologia, headquartered at Rua Alto do Pinheiro, N.º 3, 2830-130 Barreiro, VAT No. ",
          bodyAfterNif: "."
        },
        {
          title: "5. Legal framework",
          body: "The processing of personal data is governed by Lei n.º 41/2004 of 18 August (personal data protection law) and, where applicable, Regulation (EU) 2016/679 of the European Parliament and of the Council (GDPR). The legal bases are performance of a contract, consent, legitimate interest and compliance with legal obligations.",
        },
        {
          title: "6. Data retention",
          body: "Commercial contacts are kept for the period necessary to answer the request and to pursue the contractual relationship, without prejudice to applicable statutory retention periods.",
        },
        {
          title: "7. Complaints book",
          body: "Under Decree-Law No. 24/2016 of 26 February, the Livro de Reclamações is available at ",
          link: { text: "www.livroreclamacoes.pt", href: "https://www.livroreclamacoes.pt" },
          linkText: ". You may also send your complaint to the address, e-mail or phone listed on the contact page.",
        },
        {
          title: "8. Cookies",
          body: "This site uses no advertising, profiling or third-party cookies. The quote form works entirely in your browser: the data is formatted locally and sent only via WhatsApp, at your initiative. If analytics tools are introduced, this policy will be updated.",
        },
      ],
    },
  },
  es: {
    notFound: {
      code: "404",
      title: "Página no encontrada",
      intro: "La página que busca no existe o ha sido movida. Utilice los enlaces siguientes para continuar.",
      homeCta: "Volver al inicio",
      servicesCta: "Ver servicios",
      contactCta: "Contáctenos",
      languageTitle: "¿Prefiere otro idioma?",
    },
    site: {
      tagline: "Soluciones en Tecnología",
      slogan: "Calidad, seguridad y confianza en un solo lugar.",
      description:
        "Instalaciones eléctricas, energía solar fotovoltaica, climatización (HVAC) y pintura en general para inmuebles residenciales, comerciales e industriales en Portugal. Empresa con sede en Barreiro, en el distrito de Setúbal, que cubre toda el Área Metropolitana de Lisboa.",
      schedule: "Atención 24 horas",
      footerCopyright: "Todos los derechos reservados.",
      developedBy: "Desarrollado por",
      nifLabel: "NIF",
    },
    nav: {
      ariaMain: "Navegación principal",
      ariaFooter: "Navegación del pie de página",
      ariaBreadcrumb: "Ruta de navegación",
      openMenu: "Abrir menú de navegación",
      skipToContent: "Ir al contenido",
      backToTop: "Volver arriba",
      backHomeAria: "volver al inicio",
      home: "Inicio",
      services: "Servicios",
      about: "Sobre nosotros",
      portfolio: "Portafolio",
      contact: "Contacto",
      privacy: "Política de privacidad",
      requestQuote: "Solicitar presupuesto",
      languageLabel: "Idioma",
    },
    hero: {
      eyebrowSuffix: "Residencial, Comercial e Industrial",
      intro:
        "Instalaciones eléctricas, energía solar fotovoltaica, climatización y pintura en Portugal con equipo cualificado y presupuesto rápido por WhatsApp.",
      primaryCta: "Solicitar presupuesto",
      secondaryCta: "Conocer los servicios",
      bottomLeft: "Su proyecto en buenas manos",
    },
    servicesSection: {
      eyebrow: "Áreas de actuación",
      heading: "Nuestros servicios especializados",
      intro:
        "Soluciones técnicas completas para viviendas, comercios e industrias en Portugal. Consulte cada especialidad o pida un presupuesto a medida.",
      cardCta: "Saber más",
      viewAllCta: "Ver todos los servicios",
    },
    aboutFeature: {
      imageAlt: "Cuadro eléctrico industrial y comercial montado con precisión técnica",
      eyebrow: "Sobre Andreson Zeus",
      heading: "Calidad técnica y atención rápida 24h.",
      intro:
        "Andreson Zeus — Soluções em Tecnologia reúne especialistas en electricidad, energía solar, climatización y pintura en un único contacto, desde el diagnóstico hasta la entrega final.",
      pillars: [
        {
          title: "Servicio de Calidad",
          description: "Materiales certificados y acabados técnicos pensados para durar.",
        },
        {
          title: "Seguridad en Primer Lugar",
          description: "Instalaciones dimensionadas según la normativa técnica vigente.",
        },
        {
          title: "Compromiso con el Cliente",
          description: "Plazos cumplidos, presupuesto claro y respeto por su espacio.",
        },
        {
          title: "Equipo Cualificado",
          description: "Técnicos con experiencia en obras residenciales, comerciales e industriales.",
        },
      ],
      proposalCta: "Conocer nuestra propuesta",
      whatsappCta: "Hablar por WhatsApp",
    },
    portfolioHome: {
      eyebrow: "Portafolio",
      heading: "Trabajos realizados por el equipo",
      intro:
        "Muestras de intervenciones en las cuatro especialidades de Andreson Zeus, con cuidado técnico y limpieza en cada espacio.",
      sideHeading: "De la instalación eléctrica a la climatización, un único socio técnico.",
      sideIntro:
        "Cada obra sigue una planificación clara, materiales adecuados al entorno y verificación final antes de la entrega.",
      sideCta: "Solicitar presupuesto similar",
      viewAllCta: "Ver portafolio completo",
    },
    budgetSteps: {
      eyebrow: "Paso a paso",
      heading: "¿Cómo funciona el presupuesto?",
      intro: "Cuatro pasos sencillos desde su solicitud inicial hasta la propuesta técnica.",
      steps: [
        {
          title: "Elija el servicio",
          description: "Electricidad, energía solar, climatización o pintura según su necesidad.",
        },
        {
          title: "Indique el contexto",
          description: "Señale el tipo de inmueble y describa brevemente el trabajo.",
        },
        {
          title: "Envíe por WhatsApp",
          description: "Inicie el contacto directo para agilizar el diagnóstico o la visita.",
        },
        {
          title: "Evaluación y propuesta",
          description: "Nuestro equipo analiza la solicitud y presenta el presupuesto.",
        },
      ],
    },
    closingCta: {
      eyebrowPrefix: "Contacto directo",
      heading: "Solicite su presupuesto sin complicaciones.",
      intro:
        "Hable directamente con nuestro equipo técnico en Portugal para valorar su inmueble residencial, comercial o industrial.",
      whatsappCta: "Conversar por WhatsApp",
      formCta: "Formulario de presupuesto",
      callPrefix: "Llamar",
      emailPrefix: "O envíe un mensaje a",
    },
    whatsappFloat: {
      ariaLabel: "Solicitar presupuesto por WhatsApp",
      defaultMessage:
        "¡Hola! He visitado la web de Andreson Zeus y me gustaría solicitar un presupuesto.",
    },
    servicesIndexPage: {
      title: "Servicios",
      description:
        "Conozca los servicios técnicos de Andreson Zeus en Portugal: instalaciones eléctricas, energía solar fotovoltaica, climatización y pintura.",
      heroEyebrow: "Especialidades técnicas",
      heroTitle: "Soluciones completas para su inmueble.",
      heroIntro:
        "Conozca en detalle las cuatro áreas de actuación de Andreson Zeus para proyectos residenciales, comerciales e industriales en Portugal.",
      sectionEyebrow: "Nuestros servicios",
      sectionHeading: "Elija la especialidad ideal para su obra.",
      sectionIntro:
        "Cada área cuenta con diagnóstico técnico, ejecución cuidada y contacto directo por WhatsApp para resolver dudas y pedir presupuesto.",
      viewDetailsCta: "Ver detalles del servicio",
      requestQuoteCta: "Pedir presupuesto",
    },
    serviceDetailPage: {
      heroWhatsappCta: "Presupuesto por WhatsApp",
      heroFormCta: "Rellenar formulario",
      problemsEyebrow: "Diagnóstico técnico",
      segmentsEyebrow: "Ámbito de actuación",
      guaranteesEyebrow: "Garantía técnica",
      quoteHeadingPrefix: "Solicite su presupuesto de",
      quoteIntro:
        "Envíe los detalles de su solicitud directamente a nuestro WhatsApp con los datos organizados.",
    },
    aboutPage: {
      title: "Sobre nosotros",
      description:
        "Conozca Andreson Zeus — Soluções em Tecnologia, con sede en Barreiro en el distrito de Setúbal y cobertura de toda el Área Metropolitana de Lisboa: equipo multidisciplinar en electricidad, energía solar, climatización y pintura.",
      heroEyebrow: "Sobre nosotros",
      heroTitle: "Soluciones técnicas integradas basadas en la confianza.",
      heroIntro:
        "Andreson Zeus — Soluções em Tecnologia reúne especialistas en instalaciones eléctricas, energía solar, climatización y pintura para atender proyectos residenciales, comerciales e industriales en Portugal.",
      heroWhatsappCta: "Hablar con el equipo",
      heroPortfolioCta: "Ver portafolio",
      whatsappGreeting:
        "¡Hola! He visitado la página Sobre nosotros de Andreson Zeus y me gustaría solicitar un presupuesto.",
      storyHeading: "Su proyecto técnico acompañado de principio a fin.",
      storyParagraph1:
        "Reunimos, con sede en Barreiro en el distrito de Setúbal, a un único socio técnico para los cuatro frentes clave en la eficiencia y conservación de un inmueble: instalaciones eléctricas, energía solar fotovoltaica, climatización y pintura, en todo el distrito de Setúbal y el Área Metropolitana de Lisboa.",
      storyParagraph2:
        "Esto permite coordinar plazos sin conflictos entre gremios, mantener un estándar constante de seguridad y ofrecer comunicación directa hasta la finalización de la obra.",
      storyCta: "Conocer los servicios",
      mainImageAlt: "Cuadro eléctrico técnico montado por el equipo Andreson Zeus",
      detailImageAlt: "Instalación de paneles fotovoltaicos sobre cubierta",
      pillarsEyebrow: "Compromiso técnico",
      pillarsHeading: "Nuestros pilares de trabajo",
      pillars: [
        {
          title: "Calidad técnica",
          description:
            "Materiales certificados y ejecución cuidadosa para evitar retrabajos y fallos futuros.",
        },
        {
          title: "Seguridad normativa",
          description:
            "Protección eléctrica, puesta a tierra y dimensionamiento riguroso en cada instalación.",
        },
        {
          title: "Atención 24h",
          description:
            "Disponibilidad para urgencias eléctricas y citas rápidas por WhatsApp.",
        },
        {
          title: "Compromiso real",
          description:
            "Transparencia en los plazos, presupuesto claro y respeto total por el inmueble.",
        },
      ],
      audiencesEyebrow: "Segmentos",
      audiencesHeading: "A quién atendemos",
      audiencesIntro:
        "Un único equipo multidisciplinar preparado para proyectos de cualquier escala.",
      audiences: [
        {
          title: "Clientes Residenciales",
          description:
            "Reparaciones eléctricas, energía solar para ahorrar en la factura, instalación de aire acondicionado y pintura completa sin suciedad.",
        },
        {
          title: "Empresas y Comercios",
          description:
            "Mantenimiento preventivo, iluminación de escaparates, climatización de oficinas y renovación de fachadas con agilidad.",
        },
        {
          title: "Sector Industrial",
          description:
            "Cuadros eléctricos de potencia, canalizaciones industriales, sistemas solares de gran porte y pintura técnica.",
        },
      ],
    },
    portfolioPage: {
      title: "Portafolio de Trabajos Realizados",
      description:
        "Explore proyectos y servicios ejecutados por Andreson Zeus en instalaciones eléctricas, energía solar, climatización y pintura.",
      heroEyebrow: "Portafolio",
      heroTitle: "Trabajos realizados",
      heroIntro:
        "Explore intervenciones técnicas de instalaciones eléctricas, energía solar, climatización y pintura con el estándar Andreson Zeus.",
      heroCta: "Pedir presupuesto",
      whatsappGreeting:
        "¡Hola! Vi el portafolio de Andreson Zeus y me gustaría solicitar un presupuesto.",
      filterAriaLabel: "Filtrar proyectos por categoría",
      cardCta: "Solicitar servicio similar",
    },
    contactPage: {
      title: "Contacto y Solicitud de Presupuesto",
      description:
        "Contacte con Andreson Zeus en Barreiro, en el distrito de Setúbal, por WhatsApp, teléfono o formulario de presupuesto. Cubrimos toda el Área Metropolitana de Lisboa.",
      heroEyebrow: "Estamos disponibles",
      heroTitle: "Hable con Andreson Zeus",
      heroIntro:
        "Atención comercial ágil por WhatsApp y soporte técnico 24 horas para urgencias eléctricas en Barreiro y en toda el Área Metropolitana de Lisboa.",
      quoteHeading: "Será un placer ayudarle con su proyecto.",
      quoteIntro:
        "Utilice los canales directos o rellene el formulario adjunto para generar su mensaje listo para WhatsApp.",
      imageAriaLabel: "Equipo técnico en ejecución",
      imageAlt: "Instalación eléctrica ejecutada con orden por Andreson Zeus",
        locationHeading: "Dónde estamos",
        locationNote: "Sede en Barreiro, en el distrito de Setúbal.",
        areaLabel: "Área de servicio",
    },
    quoteSection: {
      eyebrow: "Presupuesto rápido",
      defaultHeading: "Solicite su presupuesto por WhatsApp",
      defaultIntro:
        "Rellene los campos siguientes para generar su solicitud formateada directamente en WhatsApp.",
      channelsHeading: "Canales de atención",
      phoneLabel: "Teléfono / WhatsApp",
      emailLabel: "Correo comercial",
      segmentsLabel: "Segmentos",
      segmentsValue: "Residencial, Comercial e Industrial",
      directWhatsappCta: "Hablar directo por WhatsApp",
      shortcutsHeading: "Acceso rápido por servicio",
      formHeading: "Formulario de presupuesto",
      formNote:
        "Sus datos se formatean localmente en su navegador para iniciar la conversación en WhatsApp.",
      nameLabel: "Nombre",
      namePlaceholder: "Su nombre completo",
      phoneFieldLabel: "Teléfono / WhatsApp",
      serviceLabel: "Servicio deseado",
      servicePlaceholder: "Seleccione un servicio",
      propertyLabel: "Tipo de inmueble",
      propertyOptions: [
        { value: "Residencial", label: "Residencial" },
        { value: "Comercial", label: "Comercial" },
        { value: "Industrial", label: "Industrial" },
      ],
      detailsLabel: "Descripción de la necesidad",
      detailsPlaceholder: "Describa el servicio, localidad en Portugal y urgencia...",
      consentPrefix:
        "Acepto enviar mis datos para atención comercial por WhatsApp conforme a la",
      consentLink: "Política de Privacidad",
      errorMessage:
        "Por favor, rellene los campos obligatorios y acepte la Política de Privacidad.",
      previewLabel: "Mensaje listo para WhatsApp:",
      submitButton: "Enviar solicitud por WhatsApp",
      waGreeting:
        "¡Hola! He visitado la web de Andreson Zeus y me gustaría solicitar un presupuesto.",
      waFieldName: "Nombre",
      waFieldPhone: "Teléfono",
      waFieldService: "Servicio",
      waFieldProperty: "Inmueble",
      waFieldDetails: "Necesidad",
      shortcuts: [
        {
          label: "Instalaciones Eléctricas",
          waMessage: "¡Hola! Me gustaría pedir presupuesto para instalaciones eléctricas.",
        },
        {
          label: "Energía Solar",
          waMessage: "¡Hola! Me gustaría pedir presupuesto para energía solar.",
        },
        {
          label: "Climatización (AVAC)",
          waMessage: "¡Hola! Me gustaría pedir presupuesto para climatización (AVAC).",
        },
        {
          label: "Pinturas",
          waMessage: "¡Hola! Me gustaría pedir presupuesto para pintura.",
        },
      ],
    },
    privacyPage: {
      title: "Política de Privacidad",
      description:
        "Transparencia sobre cómo se utilizan sus datos al solicitar un presupuesto en Andreson Zeus — Soluções em Tecnologia.",
      heroEyebrow: "Información legal",
      heroTitle: "Política de Privacidad",
      heroIntroPrefix:
        "Transparencia sobre cómo se utilizan sus datos al solicitar un presupuesto en",
      sections: [
        {
          title: "1. Datos recogidos en el formulario",
          body: "Al rellenar el formulario de presupuesto (nombre, teléfono, servicio deseado, tipo de inmueble y descripción), el sitio web no almacena estos datos en una base de datos propia. La información se formatea localmente en su navegador para abrir una conversación directa en WhatsApp iniciada por usted.",
        },
        {
          title: "2. Finalidad del uso",
          bodyBeforeEmail:
            "Los datos enviados voluntariamente por WhatsApp o correo electrónico (",
          bodyAfterEmail:
            ") se utilizan exclusivamente para responder a su solicitud, concertar visitas técnicas, elaborar presupuestos y dar soporte a los servicios contratados.",
        },
        {
          title: "3. Cesión y seguridad",
          body: "Andreson Zeus no vende, alquila ni comparte sus datos de contacto con terceros con fines publicitarios. Toda la comunicación se realiza en un entorno cifrado (HTTPS y plataforma WhatsApp).",
        },
        {
          title: "4. Derechos del titular y contacto",
          bodyBeforePhone:
            "Puede solicitar la actualización o eliminación de su historial de atención en cualquier momento por correo electrónico o por teléfono/WhatsApp al ",
          bodyAfterPhone: ".",
          bodyBeforeNif: " El responsable del tratamiento de datos es Andreson Zeus — Soluções em Tecnologia, con sede en Rua Alto do Pinheiro, N.º 3, 2830-130 Barreiro, NIF ",
          bodyAfterNif: "."
        },
        {
          title: "5. Marco legal",
          body: "El tratamiento de datos personales se rige por la Ley n.º 41/2004, de 18 de agosto (ley de protección de datos personales) y, en la medida aplicable, por el Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo (RGPD). Las bases legales son la ejecución del contrato, el consentimiento, el interés legítimo y el cumplimiento de obligaciones legales.",
        },
        {
          title: "6. Conservación de los datos",
          body: "Los contactos comerciales se conservan durante el período necesario para responder a la solicitud y para desarrollar la relación contractual, sin perjuicio de los plazos legales de conservación aplicables.",
        },
        {
          title: "7. Libro de Reclamaciones",
          body: "Según el Decreto-Ley n.º 24/2016, de 26 de febrero, existe el Libro de Reclamaciones, disponible en ",
          link: { text: "www.livroreclamacoes.pt", href: "https://www.livroreclamacoes.pt" },
          linkText: ". También puede enviar su reclamación a la dirección, correo electrónico o teléfono indicados en la página de contacto.",
        },
        {
          title: "8. Cookies",
          body: "Este sitio no utiliza cookies publicitarias, de profiling ni de terceros. El formulario de presupuesto funciona íntegramente en su navegador: los datos se formatean localmente y se envían solo por WhatsApp, por iniciativa propia. Si se incorporan herramientas de análisis estadístico, esta política se actualizará.",
        },
      ],
    },
  },
  fr: {
    notFound: {
      code: "404",
      title: "Page introuvable",
      intro: "La page que vous recherchez n'existe pas ou a été déplacée. Utilisez les liens ci-dessous pour continuer.",
      homeCta: "Retour à l'accueil",
      servicesCta: "Voir les services",
      contactCta: "Nous contacter",
      languageTitle: "Vous préférez une autre langue ?",
    },
    site: {
      tagline: "Solutions en Technologie",
      slogan: "Qualité, sécurité et confiance en un seul endroit.",
      description:
        "Installations électriques, énergie solaire photovoltaïque, CVC/climatisation et peinture générale pour biens résidentiels, commerciaux et industriels au Portugal. Entreprise établie à Barreiro, dans le district de Setúbal, couvrant toute l'aire métropolitaine de Lisbonne.",
      schedule: "Intervention 24h/24",
      footerCopyright: "Tous droits réservés.",
      developedBy: "Développé par",
      nifLabel: "NIF",
    },
    nav: {
      ariaMain: "Navigation principale",
      ariaFooter: "Navigation du pied de page",
      ariaBreadcrumb: "Fil d'Ariane",
      openMenu: "Ouvrir le menu de navigation",
      skipToContent: "Aller au contenu",
      backToTop: "Haut de page",
      backHomeAria: "retour à l'accueil",
      home: "Accueil",
      services: "Services",
      about: "À propos",
      portfolio: "Réalisations",
      contact: "Contact",
      privacy: "Politique de confidentialité",
      requestQuote: "Demander un devis",
      languageLabel: "Langue",
    },
    hero: {
      eyebrowSuffix: "Résidentiel, Commercial et Industriel",
      intro:
        "Installations électriques, énergie solaire photovoltaïque, climatisation CVC et peinture au Portugal avec une équipe qualifiée et devis rapide sur WhatsApp.",
      primaryCta: "Demander un devis",
      secondaryCta: "Découvrir les services",
      bottomLeft: "Votre projet entre de bonnes mains",
    },
    servicesSection: {
      eyebrow: "Domaines d'expertise",
      heading: "Nos services spécialisés",
      intro:
        "Solutions techniques complètes pour habitations, commerces et sites industriels au Portugal. Découvrez chaque spécialité ou demandez un devis personnalisé.",
      cardCta: "En savoir plus",
      viewAllCta: "Voir tous les services",
    },
    aboutFeature: {
      imageAlt: "Tableau électrique industriel et commercial assemblé avec précision technique",
      eyebrow: "À propos d'Andreson Zeus",
      heading: "Qualité technique et intervention rapide 24h/24.",
      intro:
        "Andreson Zeus — Soluções em Tecnologia réunit des spécialistes en électricité, énergie solaire, climatisation CVC et peinture en un seul interlocuteur, du diagnostic à la livraison.",
      pillars: [
        {
          title: "Service de Qualité",
          description: "Matériaux certifiés et finitions techniques conçues pour durer.",
        },
        {
          title: "Sécurité avant tout",
          description: "Installations dimensionnées selon les normes techniques en vigueur.",
        },
        {
          title: "Engagement Client",
          description: "Délais respectés, devis clair et soin constant de votre espace.",
        },
        {
          title: "Équipe Qualifiée",
          description: "Techniciens expérimentés pour projets résidentiels, commerciaux et industriels.",
        },
      ],
      proposalCta: "Découvrir notre approche",
      whatsappCta: "Écrire sur WhatsApp",
    },
    portfolioHome: {
      eyebrow: "Réalisations",
      heading: "Travaux exécutés par l'équipe",
      intro:
        "Aperçu d'interventions dans les quatre spécialités d'Andreson Zeus, avec rigueur technique et propreté du chantier.",
      sideHeading: "De l'installation électrique à la climatisation, un seul partenaire technique.",
      sideIntro:
        "Chaque chantier suit une planification claire, des matériaux adaptés et une vérification complète avant la remise.",
      sideCta: "Demander un devis similaire",
      viewAllCta: "Voir toutes les réalisations",
    },
    budgetSteps: {
      eyebrow: "Étape par étape",
      heading: "Comment fonctionne le devis ?",
      intro: "Quatre étapes simples de votre demande initiale jusqu'à la proposition technique.",
      steps: [
        {
          title: "Choisissez le service",
          description: "Électricité, solaire, climatisation CVC ou peinture selon votre besoin.",
        },
        {
          title: "Précisez le contexte",
          description: "Indiquez le type de bien et décrivez brièvement les travaux.",
        },
        {
          title: "Envoyez sur WhatsApp",
          description: "Lancez le contact direct pour accélérer le diagnostic ou la visite.",
        },
        {
          title: "Étude et proposition",
          description: "Notre équipe évalue la demande et vous remet le devis.",
        },
      ],
    },
    closingCta: {
      eyebrowPrefix: "Contact direct",
      heading: "Demandez votre devis en toute simplicité.",
      intro:
        "Échangez directement avec notre équipe technique au Portugal pour évaluer votre bien résidentiel, commercial ou industriel.",
      whatsappCta: "Discuter sur WhatsApp",
      formCta: "Formulaire de devis",
      callPrefix: "Appeler",
      emailPrefix: "Ou envoyez un e-mail à",
    },
    whatsappFloat: {
      ariaLabel: "Demander un devis sur WhatsApp",
      defaultMessage:
        "Bonjour ! J'ai consulté le site d'Andreson Zeus et je souhaite demander un devis.",
    },
    servicesIndexPage: {
      title: "Services",
      description:
        "Découvrez les services techniques d'Andreson Zeus au Portugal : électricité, énergie solaire photovoltaïque, climatisation CVC et peinture.",
      heroEyebrow: "Spécialités techniques",
      heroTitle: "Des solutions complètes pour votre bien.",
      heroIntro:
        "Découvrez en détail les quatre domaines d'intervention d'Andreson Zeus pour vos projets résidentiels, commerciaux et industriels au Portugal.",
      sectionEyebrow: "Nos services",
      sectionHeading: "Choisissez la spécialité adaptée à votre chantier.",
      sectionIntro:
        "Chaque domaine inclut un diagnostic technique, une exécution soignée et un contact direct sur WhatsApp pour poser vos questions et obtenir un devis.",
      viewDetailsCta: "Voir les détails du service",
      requestQuoteCta: "Demander un devis",
    },
    serviceDetailPage: {
      heroWhatsappCta: "Devis sur WhatsApp",
      heroFormCta: "Remplir le formulaire",
      problemsEyebrow: "Diagnostic technique",
      segmentsEyebrow: "Domaine d'intervention",
      guaranteesEyebrow: "Garantie technique",
      quoteHeadingPrefix: "Demandez votre devis pour",
      quoteIntro:
        "Transmettez les détails de votre demande directement sur notre WhatsApp avec des informations structurées.",
    },
    aboutPage: {
      title: "À propos",
      description:
        "Découvrez Andreson Zeus — Soluções em Tecnologia, établie à Barreiro dans le district de Setúbal et couvrant toute l'aire métropolitaine de Lisbonne : équipe pluridisciplinaire en électricité, énergie solaire, climatisation CVC et peinture.",
      heroEyebrow: "À propos",
      heroTitle: "Des solutions techniques intégrées fondées sur la confiance.",
      heroIntro:
        "Andreson Zeus — Soluções em Tecnologia réunit des spécialistes en installations électriques, énergie solaire, climatisation CVC et peinture pour accompagner vos projets résidentiels, commerciaux et industriels au Portugal.",
      heroWhatsappCta: "Parler à l'équipe",
      heroPortfolioCta: "Voir les réalisations",
      whatsappGreeting:
        "Bonjour ! J'ai consulté la page À propos d'Andreson Zeus et je souhaite demander un devis.",
      storyHeading: "Votre projet technique suivi du début à la remise des clés.",
      storyParagraph1:
        "Nous réunissons, établis à Barreiro dans le district de Setúbal, un interlocuteur unique pour les quatre piliers essentiels de la performance et de l'entretien d'un bien : électricité, énergie solaire photovoltaïque, climatisation CVC et peinture, dans tout le district de Setúbal et l'aire métropolitaine de Lisbonne.",
      storyParagraph2:
        "Cela permet de coordonner les délais sans friction entre corps de métier, d'assurer un niveau constant de sécurité et de garder un contact direct jusqu'à la fin des travaux.",
      storyCta: "Découvrir les services",
      mainImageAlt: "Tableau électrique technique assemblé par l'équipe Andreson Zeus",
      detailImageAlt: "Installation de panneaux photovoltaïques sur toiture",
      pillarsEyebrow: "Engagement technique",
      pillarsHeading: "Nos piliers d'action",
      pillars: [
        {
          title: "Qualité technique",
          description:
            "Matériaux certifiés et mise en œuvre soignée pour éviter reprises et pannes futures.",
        },
        {
          title: "Sécurité réglementaire",
          description:
            "Protection électrique, mise à la terre et dimensionnement rigoureux de chaque installation.",
        },
        {
          title: "Disponibilité 24h/24",
          description:
            "Réactivité pour les urgences électriques et prise de rendez-vous rapide sur WhatsApp.",
        },
        {
          title: "Engagement réel",
          description:
            "Délais transparents, devis clair et respect total du bien du client.",
        },
      ],
      audiencesEyebrow: "Segments",
      audiencesHeading: "À qui nous nous adressons",
      audiencesIntro:
        "Une seule équipe pluridisciplinaire prête pour des projets de toute envergure.",
      audiences: [
        {
          title: "Particuliers",
          description:
            "Dépannages électriques, énergie solaire pour réduire la facture, pose de climatisation et peinture intérieure ou extérieure sans salissure.",
        },
        {
          title: "Entreprises et Commerces",
          description:
            "Maintenance préventive, éclairage de vitrines, climatisation de bureaux et rénovation rapide de façades.",
        },
        {
          title: "Secteur Industriel",
          description:
            "Tableaux électriques de puissance, chemins de câbles, centrales solaires de grande capacité et revêtements techniques.",
        },
      ],
    },
    portfolioPage: {
      title: "Portfolio des réalisations",
      description:
        "Découvrez les chantiers réalisés par Andreson Zeus en installations électriques, énergie solaire, climatisation CVC et peinture.",
      heroEyebrow: "Réalisations",
      heroTitle: "Travaux réalisés",
      heroIntro:
        "Découvrez des interventions techniques en électricité, énergie solaire, climatisation CVC et peinture selon l'exigence Andreson Zeus.",
      heroCta: "Demander un devis",
      whatsappGreeting:
        "Bonjour ! J'ai consulté les réalisations d'Andreson Zeus et je souhaite demander un devis.",
      filterAriaLabel: "Filtrer les projets par catégorie",
      cardCta: "Demander un service similaire",
    },
    contactPage: {
      title: "Contact et demande de devis",
      description:
        "Contactez Andreson Zeus à Barreiro, dans le district de Setúbal, par WhatsApp, téléphone ou via notre formulaire de devis. Nous couvrons toute l'aire métropolitaine de Lisbonne.",
      heroEyebrow: "À votre écoute",
      heroTitle: "Contacter Andreson Zeus",
      heroIntro:
        "Réponse commerciale rapide sur WhatsApp et assistance technique 24h/24 pour les urgences électriques à Barreiro et dans toute l'aire métropolitaine de Lisbonne.",
      quoteHeading: "Nous serons ravis de vous accompagner.",
      quoteIntro:
        "Utilisez nos canaux directs ou remplissez le formulaire ci-contre pour générer votre message prêt pour WhatsApp.",
      imageAriaLabel: "Équipe technique en intervention",
      imageAlt: "Installation électrique réalisée avec soin par Andreson Zeus",
        locationHeading: "Où sommes-nous",
        locationNote: "Siège à Barreiro, dans le district de Setúbal.",
        areaLabel: "Zone d'intervention",
    },
    quoteSection: {
      eyebrow: "Devis rapide",
      defaultHeading: "Demandez votre devis sur WhatsApp",
      defaultIntro:
        "Remplissez les champs ci-dessous pour préparer votre demande structurée directement dans WhatsApp.",
      channelsHeading: "Canaux de contact",
      phoneLabel: "Téléphone / WhatsApp",
      emailLabel: "E-mail commercial",
      segmentsLabel: "Segments",
      segmentsValue: "Résidentiel, Commercial et Industriel",
      directWhatsappCta: "Écrire directement sur WhatsApp",
      shortcutsHeading: "Accès rapide par service",
      formHeading: "Formulaire de devis",
      formNote:
        "Vos informations sont mises en forme localement dans votre navigateur pour ouvrir la conversation WhatsApp.",
      nameLabel: "Nom",
      namePlaceholder: "Votre nom complet",
      phoneFieldLabel: "Téléphone / WhatsApp",
      serviceLabel: "Service souhaité",
      servicePlaceholder: "Sélectionnez un service",
      propertyLabel: "Type de bien",
      propertyOptions: [
        { value: "Résidentiel", label: "Résidentiel" },
        { value: "Commercial", label: "Commercial" },
        { value: "Industriel", label: "Industriel" },
      ],
      detailsLabel: "Description du besoin",
      detailsPlaceholder: "Décrivez le service, la localité au Portugal et l'urgence...",
      consentPrefix:
        "J'accepte de transmettre mes coordonnées pour un suivi commercial via WhatsApp conformément à la",
      consentLink: "Politique de confidentialité",
      errorMessage:
        "Veuillez remplir les champs obligatoires et accepter la Politique de confidentialité.",
      previewLabel: "Message prêt pour WhatsApp :",
      submitButton: "Envoyer la demande sur WhatsApp",
      waGreeting:
        "Bonjour ! J'ai consulté le site d'Andreson Zeus et je souhaite demander un devis.",
      waFieldName: "Nom",
      waFieldPhone: "Téléphone",
      waFieldService: "Service",
      waFieldProperty: "Bien",
      waFieldDetails: "Besoin",
      shortcuts: [
        {
          label: "Installations Électriques",
          waMessage: "Bonjour ! Je souhaite un devis pour des installations électriques.",
        },
        {
          label: "Énergie Solaire",
          waMessage: "Bonjour ! Je souhaite un devis pour l'énergie solaire.",
        },
        {
          label: "CVC (Climatisation)",
          waMessage: "Bonjour ! Je souhaite un devis pour la climatisation (CVC).",
        },
        {
          label: "Peinture",
          waMessage: "Bonjour ! Je souhaite un devis pour des travaux de peinture.",
        },
      ],
    },
    privacyPage: {
      title: "Politique de confidentialité",
      description:
        "Transparence sur l'utilisation de vos données lors d'une demande de devis auprès d'Andreson Zeus — Soluções em Tecnologia.",
      heroEyebrow: "Informations légales",
      heroTitle: "Politique de confidentialité",
      heroIntroPrefix:
        "Transparence sur l'utilisation de vos données lors d'une demande de devis auprès de",
      sections: [
        {
          title: "1. Données recueillies dans le formulaire",
          body: "Lorsque vous remplissez le formulaire de devis (nom, téléphone, service souhaité, type de bien et description), le site ne stocke pas ces données dans sa propre base de données. Les informations sont mises en forme localement dans votre navigateur afin d'ouvrir une conversation directe sur WhatsApp initiée par vous.",
        },
        {
          title: "2. Finalité d'utilisation",
          bodyBeforeEmail:
            "Les données transmises volontairement par WhatsApp ou par e-mail (",
          bodyAfterEmail:
            ") sont utilisées exclusivement pour répondre à votre demande, planifier des visites techniques, établir des devis et assurer le suivi des prestations.",
        },
        {
          title: "3. Partage et sécurité",
          body: "Andreson Zeus ne vend, ne loue et ne partage pas vos coordonnées avec des tiers à des fins publicitaires. Tous les échanges s'effectuent dans un environnement chiffré (HTTPS et plateforme WhatsApp).",
        },
        {
          title: "4. Droits des personnes et contact",
          bodyBeforePhone:
            "Vous pouvez demander la mise à jour ou la suppression de votre historique d'échange à tout moment par e-mail ou par téléphone/WhatsApp au ",
          bodyAfterPhone: ".",
          bodyBeforeNif: " Le responsable du traitement des données est Andreson Zeus — Soluções em Tecnologia, établie Rua Alto do Pinheiro, N.º 3, 2830-130 Barreiro, NIF ",
          bodyAfterNif: "."
        },
        {
          title: "5. Cadre juridique",
          body: "Le traitement des données à caractère personnel est régi par la loi n.º 41/2004 du 18 août (loi sur la protection des données à caractère personnel) et, dans la mesure applicable, par le règlement (UE) 2016/679 du Parlement européen et du Conseil (RGPD). Les bases légales sont l'exécution du contrat, le consentement, l'intérêt légitime et le respect des obligations légales.",
        },
        {
          title: "6. Conservation des données",
          body: "Les contacts commerciaux sont conservés pendant la période nécessaire à la réponse à la demande et à la poursuite de la relation contractuelle, sans préjudice des délais légaux de conservation.",
        },
        {
          title: "7. Livre des Réclamations",
          body: "En application du décret-loi n.º 24/2016 du 26 février, le Livre de Réclamações est accessible sur ",
          link: { text: "www.livroreclamacoes.pt", href: "https://www.livroreclamacoes.pt" },
          linkText: ". Vous pouvez également adresser votre réclamation à l'adresse, à l'adresse e-mail ou au téléphone indiqués sur la page de contact.",
        },
        {
          title: "8. Cookies",
          body: "Ce site n'utilise aucun cookie publicitaire, de profilage ni de tiers. Le formulaire de devis fonctionne entièrement dans votre navigateur : les données sont formatées localement et envoyées uniquement via WhatsApp, à votre initiative. Si des outils d'analyse statistique sont ajoutés, cette politique sera mise à jour.",
        },
      ],
    },
  },
};
