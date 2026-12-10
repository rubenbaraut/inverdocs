import type { Dictionary } from '../types';

export default {
  languageSwitchLabel: 'Idioma',
  suggestionTemplate: 'Parece que você prefere {lang}. Quer ver esta página em {lang}?',
  suggestionAccept: 'Mudar',
  suggestionDismiss: 'Não, obrigado',

  nav: {
    solutions: 'Soluções',
    features: 'Funcionalidades',
    pricing: 'Preços',
    demo: 'Demonstração',
    earlyAccess: 'Acesso antecipado',
    menuLabel: 'Abrir o menu',
  },

  footerNav: {
    howItWorks: 'Como funciona',
    integrations: 'Integrações',
    security: 'Segurança',
    about: 'Sobre nós',
    contact: 'Contacto',
  },

  footer: {
    identity: 'Feito na Catalunha. Pensado para profissionais em qualquer lugar.',
    prelaunchNotice: 'O InverDocs está em fase de pré-lançamento — ainda não é um produto disponível.',
  },

  home: {
    heroEyebrow: 'Pré-lançamento',
    tagline: 'Menos papelada. Mais negócio.',
    heroSubtitle:
      'Um link revogável para os seus clientes enviarem documentos — você deixa de persegui-los por e-mail e WhatsApp.',
    ctaPrimary: 'Acesso antecipado',
    ctaSecondary: 'Como funciona',
    problemTitle: 'O problema não é o cliente. É como você pede os documentos.',
    problemBody:
      'E-mails dispersos, mensagens de WhatsApp perdidas, pastas que nunca batem. Cada processo vira uma caça aos documentos que não deveria ser necessária.',
    stepsTitle: 'Como funciona',
    steps: [
      { title: 'Crie o processo', body: 'Escolha o modelo do seu setor e os documentos necessários.' },
      { title: 'Envie o link', body: 'O seu cliente recebe um link único, sem precisar criar conta.' },
      {
        title: 'Acompanhe',
        body: 'Veja o que falta, envie lembretes e receba um aviso quando o processo estiver completo.',
      },
    ],
    demoTitle: 'Demonstração interativa',
    demoBody: 'Experimente o fluxo completo com um processo fictício, sem carregar nenhum ficheiro real.',
    demoCta: 'Experimentar a demonstração',
    sectorsTitle: 'Pensado para o seu setor',
    sectorsBody:
      'Cada setor tem os seus próprios documentos, prazos e dores de cabeça. O InverDocs se adapta ao seu, não o contrário.',
    sectorsCta: 'Ver todos os setores',
    sectorsOtherTitle: 'Tens um caso diferente?',
    sectorsOtherBody: 'Escreve-nos diretamente — dizemos-te se encaixa.',
    benefitsTitle: 'Por que o InverDocs',
    benefits: [
      {
        title: 'Um link, não dez e-mails',
        body: 'Um único link revogável substitui a cadeia interminável de e-mails e mensagens.',
      },
      {
        title: 'Acompanhamento automático',
        body: 'Veja a qualquer momento o que falta e quem precisa completar, sem precisar perguntar você mesmo.',
      },
      {
        title: 'O seu próprio armazenamento',
        body: 'Os documentos são guardados no seu próprio Drive, OneDrive ou Dropbox — não nos nossos servidores.',
      },
      {
        title: 'Complementa o que você já usa',
        body: 'Não é um novo CRM nem um novo ERP: funciona junto com o que você já tem.',
      },
    ],
    integrationsTitle: 'Armazenamento e integrações previstas',
    integrationsBody: 'Está prevista a conexão com Google Drive, OneDrive e Dropbox.',
    integrationsNote: 'Pré-lançamento — ainda não implementado.',
    languagesTitle: 'No seu idioma',
    languagesBody: 'Disponível em catalão, espanhol, inglês, francês, alemão, italiano e português.',
    pricingTeaserTitle: 'Preços indicativos',
    pricingTeaserBody: 'Preços provisórios em EUR por mês + IVA, enquanto validamos o produto com vocês.',
    pricingTeaserCta: 'Ver preços',
    faqTitle: 'Perguntas frequentes',
    faq: [
      {
        q: 'Já é um produto disponível?',
        a: 'Não. Estamos em fase de validação pré-lançamento; o acesso antecipado permite que você seja um dos primeiros quando abrirmos.',
      },
      {
        q: 'Onde ficam guardados os meus documentos?',
        a: 'Previsto: no seu próprio Drive, OneDrive ou Dropbox — ainda não implementado.',
      },
      { q: 'Inscrever-me implica algum compromisso?', a: 'Não. O acesso antecipado não tem custo nem compromisso.' },
    ],
    finalCtaTitle: 'Quer ser um dos primeiros?',
    finalCtaBody: 'Inscreva-se no acesso antecipado — sem custo nem compromisso.',
    finalCtaButton: 'Acesso antecipado',
  },

  solutions: {
    title: 'Soluções por setor',
    intro: 'Cada profissão tem os seus próprios documentos e prazos. Escolha o seu setor.',
  },

  sectors: {
    realEstate: {
      name: 'Imobiliárias',
      tagline: 'Dedique mais tempo a fechar negócios, não a perseguir documentos.',
      intro:
        'O arrendamento e a compra e venda envolvem documentação dispersa, e candidatos e proprietários diferentes em cada negócio.',
      painPoints: [
        'Documentação dispersa entre e-mail e WhatsApp',
        'Candidatos e proprietários com requisitos diferentes',
        'Acompanhamento manual dos processos abertos',
      ],
      cta: 'Ver como funciona para imobiliárias',
      valueProp: 'A InverDocs não é um sítio para guardar documentos: é o que lhe poupa de os perseguir por e-mail e WhatsApp.',
      useCases: [
        'Arrendamento: peça documento de identificação, recibos de vencimento e contrato de trabalho ao candidato com um único link.',
        'Compra e venda: solicite a escritura, a certidão de habitabilidade e o certificado energético sem perseguir o proprietário por e-mail.',
        'Renovação de contrato: peça novamente apenas os documentos expirados, sem refazer todo o processo.',
      ],
      docExamples: [
        'Documento de identificação do candidato',
        'Últimos 3 recibos de vencimento',
        'Contrato de trabalho em vigor',
        'Comprovativo de domiciliação bancária',
      ],
      howItWorks: [
        { title: 'Escolha o modelo', body: 'Selecione arrendamento ou compra e venda e a lista de documentos é gerada automaticamente.' },
        { title: 'Envie o link', body: 'O cliente carrega os documentos através de um único link, sem conta nem palavra-passe.' },
        { title: 'Acompanhe o processo', body: 'Vê instantaneamente o que já chegou e o que ainda falta.' },
      ],
      comparisonTraditional: [
        'Pedir documentos um a um por e-mail ou WhatsApp',
        'Perder o rasto de quem enviou o quê',
        'Telefonar para recordar os documentos pendentes',
        'Refazer todo o processo se um ficheiro se perder',
      ],
      comparisonInverdocs: [
        'Um único link com toda a lista de documentos',
        'Estado de cada documento visível em tempo real',
        'Lembretes sem ter de telefonar',
        'Processo sempre acessível, sem o refazer',
      ],
      benefits: [
        'Menos tempo administrativo por operação',
        'Candidatos e proprietários que sabem exatamente o que falta',
        'Histórico do processo sempre à mão',
        'Menos documentos perdidos entre conversas',
      ],
      pricingNote:
        'Ainda estamos em acesso antecipado: os preços definitivos serão confirmados antes do lançamento. Inscreva-se para garantir as condições iniciais.',
      faqs: [
        { q: 'Os meus clientes precisam de criar uma conta?', a: 'Não. Recebem um link e carregam os documentos diretamente, sem registo.' },
        {
          q: 'Posso usar a minha própria lista de documentos?',
          a: 'Sim, pode personalizar a lista para cada processo, com a quantidade que precisar de cada documento.',
        },
        {
          q: 'O que acontece aos documentos depois de recebidos?',
          a: 'Podem ser vistos a partir do processo; esta demonstração ainda não inclui armazenamento a longo prazo nem integrações com o seu CRM.',
        },
        {
          q: 'Quando estará disponível para todos?',
          a: 'Já pode experimentá-lo com dados fictícios nesta página; o acesso antecipado dá-lhe prioridade quando abrirmos o produto completo.',
        },
      ],
      finalCta: 'Experimente agora com um processo de arrendamento fictício',
    },
    mortgage: {
      name: 'Intermediários de crédito',
      tagline: 'Menos documentos pendentes. Mais hipotecas concluídas.',
      intro:
        'Os processos de crédito dependem de documentação laboral, fiscal e bancária que muitas vezes chega incompleta.',
      painPoints: [
        'Processos incompletos que bloqueiam a tramitação',
        'Documentação laboral, fiscal e bancária dispersa',
        'Lembretes manuais ao cliente',
      ],
      cta: 'Ver como funciona para intermediários de crédito',
      valueProp:
        'A InverDocs não é uma gestão documental: é o que lhe poupa de perseguir recibos de vencimento, extratos e impostos para fechar o processo.',
      useCases: [
        'Crédito para trabalhador por conta de outrem: peça recibos de vencimento, contrato e declaração de situação profissional num único envio.',
        'Crédito para trabalhador independente: solicite declarações trimestrais e anuais sem avançar cliente a cliente.',
        'Dois titulares: cada titular recebe o seu próprio link e carrega apenas os seus documentos.',
      ],
      docExamples: [
        'Últimos 3 recibos de vencimento',
        'Declaração de IRS',
        'Declaração de situação profissional',
        'Extratos bancários dos últimos 3 meses',
      ],
      howItWorks: [
        { title: 'Escolha o modelo de crédito', body: 'A lista de documentos necessários é gerada automaticamente.' },
        { title: 'Envie o link ao cliente', body: 'Cada titular carrega os seus documentos sem conta nem palavra-passe.' },
        { title: 'Acompanhe o processo', body: 'Sabe instantaneamente que documentos faltam para fechar o dossiê.' },
      ],
      comparisonTraditional: [
        'Perseguir recibos de vencimento e extratos por e-mail ou telefone',
        'Repetir o pedido quando um documento expira',
        'Não saber se o cliente já enviou tudo',
        'Dossiês incompletos que atrasam o banco',
      ],
      comparisonInverdocs: [
        'Lista de documentos clara desde o primeiro dia',
        'Estado de cada documento, titular a titular',
        'Avisos automáticos sem ter de telefonar',
        'Dossiê completo antes de o enviar ao banco',
      ],
      benefits: [
        'Menos tempo à procura de documentos antes de enviar o dossiê',
        'Clientes que sabem exatamente o que falta',
        'Menos trocas de e-mails',
        'Processos mais rápidos de fechar',
      ],
      pricingNote: 'Os preços ainda estão por confirmar durante o acesso antecipado. Inscreva-se para garantir as condições iniciais.',
      faqs: [
        {
          q: 'Posso gerir vários titulares no mesmo processo?',
          a: 'Sim, cada titular pode receber o seu próprio link para carregar apenas os documentos que lhe correspondem.',
        },
        {
          q: 'Os documentos são validados automaticamente?',
          a: 'Esta demonstração mostra o estado de recebido ou pendente de cada documento; a validação de conteúdo não faz parte da demonstração atual.',
        },
        {
          q: 'Liga-se ao banco ou à instituição?',
          a: 'Não, atualmente não há nenhuma integração bancária ativa; é uma demonstração do fluxo de recolha de documentos.',
        },
        {
          q: 'Quando poderei usá-lo com clientes reais?',
          a: 'Ainda estamos a validar o produto. Experimente-o com dados fictícios e inscreva-se no acesso antecipado para ser dos primeiros.',
        },
      ],
      finalCta: 'Experimente agora com um processo de crédito fictício',
    },
    property: {
      name: 'Administradores de condomínios',
      tagline: 'Gerencie condomínios, não e-mails pendentes.',
      intro: 'Cada condomínio envolve titularidades, fornecedores e seguros que precisam ser mantidos atualizados.',
      painPoints: [
        'Titularidades e fornecedores dispersos',
        'Seguros e documentos que precisam de revisão',
        'Comunicação repetitiva com cada proprietário',
      ],
      cta: 'Ver como funciona para administradores de condomínios',
      valueProp: 'A InverDocs não é um arquivo de condomínios: é o que lhe poupa de perseguir cada proprietário por e-mail para obter o que falta.',
      useCases: [
        'Novo condomínio: peça escritura, IMI e dados de contacto a cada proprietário com um único link.',
        'Renovação de seguro: solicite apólices e recibos atualizados sem telefonar condomínio a condomínio.',
        'Mudança de fornecedor: recolha orçamentos e documentação do novo fornecedor num único processo.',
      ],
      docExamples: [
        'Escritura da propriedade',
        'Último recibo do IMI',
        'Certidão de residência',
        'Apólice de seguro do condomínio',
      ],
      howItWorks: [
        { title: 'Escolha o modelo de gestão', body: 'A lista de documentos necessários é gerada automaticamente.' },
        { title: 'Envie o link a cada proprietário', body: 'Cada proprietário carrega os seus documentos sem conta nem palavra-passe.' },
        { title: 'Acompanhe todos os condomínios', body: 'Vê de imediato que proprietários ainda não enviaram nada.' },
      ],
      comparisonTraditional: [
        'Telefonar ou escrever condomínio a condomínio para pedir documentos',
        'Papéis e e-mails repartidos entre várias pessoas',
        'Não saber quem enviou o seguro renovado',
        'Repetir o mesmo pedido todos os anos',
      ],
      comparisonInverdocs: [
        'Um link por proprietário, sem telefonemas',
        'Documentação de cada condomínio centralizada',
        'Estado de cada proprietário visível de imediato',
        'O mesmo modelo reutilizável ano após ano',
      ],
      benefits: [
        'Menos chamadas para pedir papéis',
        'Proprietários que sabem exatamente o que enviar',
        'Documentação de cada condomínio sempre localizável',
        'Menos tempo perdido entre condomínios diferentes',
      ],
      pricingNote:
        'Ainda estamos em acesso antecipado: os preços definitivos serão confirmados antes do lançamento. Inscreva-se para garantir as condições iniciais.',
      faqs: [
        {
          q: 'Posso gerir vários condomínios ao mesmo tempo?',
          a: 'Sim, cada condomínio é um processo independente com o seu próprio link por proprietário.',
        },
        { q: 'Os proprietários precisam de criar uma conta?', a: 'Não. Recebem um link e carregam os documentos diretamente, sem registo.' },
        {
          q: 'Posso reutilizar a mesma lista de documentos?',
          a: 'Sim, pode personalizá-la uma vez e usá-la como modelo para os próximos condomínios.',
        },
        {
          q: 'Quando estará disponível para todos?',
          a: 'Já pode experimentá-lo com dados fictícios nesta página; o acesso antecipado dá-lhe prioridade quando abrirmos o produto completo.',
        },
      ],
      finalCta: 'Experimente agora com um processo de condomínio fictício',
    },
    accounting: {
      name: 'Contabilidades',
      tagline: 'Os seus clientes, em dia. Os seus documentos, também.',
      intro: 'Faturas, fechamentos e documentação laboral e fiscal chegam de cada cliente em momentos diferentes.',
      painPoints: [
        'Faturas e documentação dispersas por cliente',
        'Fechamentos que dependem de documentos pendentes',
        'Documentação laboral e fiscal recorrente',
      ],
      cta: 'Ver como funciona para contabilidades',
      valueProp: 'A InverDocs não é uma gestão documental: é o que lhe poupa de perseguir faturas e documentação laboral cliente a cliente.',
      useCases: [
        'Fecho trimestral: peça faturas e documentação fiscal a cada cliente com um único link.',
        'Folhas de vencimento do mês: solicite os documentos que faltam sem telefonar um a um.',
        'Novo cliente: recolha toda a documentação inicial num único processo.',
      ],
      docExamples: ['Documento de identificação', 'Últimas faturas emitidas e recebidas', 'Último recibo do IMI', 'Certidão de residência'],
      howItWorks: [
        { title: 'Escolha o modelo de gestão', body: 'A lista de documentos necessários é gerada automaticamente.' },
        { title: 'Envie o link ao cliente', body: 'Cada cliente carrega os seus documentos sem conta nem palavra-passe.' },
        { title: 'Acompanhe todos os clientes', body: 'Vê de imediato quem ainda não enviou nada antes do fecho.' },
      ],
      comparisonTraditional: [
        'Perseguir faturas por e-mail cliente a cliente',
        'Fechos atrasados por documentos pendentes',
        'Não saber quem já enviou a documentação do mês',
        'Repetir o mesmo pedido a cada fecho',
      ],
      comparisonInverdocs: [
        'Um link por cliente, sem perseguir',
        'Documentação de cada cliente centralizada',
        'Estado de cada cliente visível antes do fecho',
        'O mesmo modelo reutilizável todos os meses',
      ],
      benefits: [
        'Menos tempo a perseguir documentos a cada fecho',
        'Clientes que sabem exatamente o que enviar',
        'Documentação de cada cliente sempre localizável',
        'Fechos mais pontuais',
      ],
      pricingNote:
        'Ainda estamos em acesso antecipado: os preços definitivos serão confirmados antes do lançamento. Inscreva-se para garantir as condições iniciais.',
      faqs: [
        { q: 'Posso gerir muitos clientes ao mesmo tempo?', a: 'Sim, cada cliente tem o seu próprio processo e link independentes.' },
        { q: 'Os meus clientes precisam de criar uma conta?', a: 'Não. Recebem um link e carregam os documentos diretamente, sem registo.' },
        { q: 'Posso usar a mesma lista em todos os fechos?', a: 'Sim, pode personalizá-la uma vez e reutilizá-la como modelo.' },
        {
          q: 'Quando estará disponível para todos?',
          a: 'Já pode experimentá-lo com dados fictícios nesta página; o acesso antecipado dá-lhe prioridade quando abrirmos o produto completo.',
        },
      ],
      finalCta: 'Experimente agora com um processo de contabilidade fictício',
    },
    landlord: {
      name: 'Proprietários particulares',
      tagline: 'Uma mensagem para todos. Um link para cada um.',
      intro:
        'Quando publica um anúncio de arrendamento, dezenas de pessoas candidatam-se no mesmo dia. Crie um processo e partilhe um link individual com cada candidato, em vez de repetir a mesma conversa vezes sem conta.',
      painPoints: [
        'Dezenas de mensagens repetidas sempre que publica um anúncio',
        'Documentos de cada candidato dispersos entre email e WhatsApp',
        'Difícil comparar quem tem a documentação completa antes de decidir',
      ],
      cta: 'Ver como funciona para proprietários particulares',
      valueProp: 'A InverDocs não é um sítio para guardar documentos: é o que lhe poupa de repetir a mesma conversa com cada candidato.',
      useCases: [
        'Publica um anúncio: envie o mesmo link a todos os candidatos que escrevem no primeiro dia.',
        'Compara candidatos: vê de imediato quem já enviou toda a documentação e quem não.',
        'Escolhe o inquilino: partilha o processo apenas com a pessoa escolhida.',
      ],
      docExamples: [
        'Documento de identificação do candidato',
        'Comprovativo de rendimentos',
        'Declaração de situação profissional',
        'Fiança bancária ou fiador',
      ],
      howItWorks: [
        { title: 'Escolha o modelo de arrendamento', body: 'A lista de documentos necessários é gerada automaticamente.' },
        { title: 'Partilhe o mesmo link', body: 'Cada candidato abre-o e carrega os seus próprios documentos separadamente.' },
        { title: 'Compare quem tem o processo completo', body: 'Vê instantaneamente quem enviou tudo e quem não.' },
      ],
      comparisonTraditional: [
        'Repetir a mesma explicação a cada pessoa que escreve',
        'Documentos de diferentes candidatos misturados na mesma conversa',
        'Não saber quem enviou tudo e quem não',
        'Decidir sem ter toda a informação à mão',
      ],
      comparisonInverdocs: [
        'Um único link para todos os candidatos',
        'Documentos de cada candidato separados automaticamente',
        'Estado de cada candidato visível de imediato',
        'Decisão mais fácil com toda a informação reunida',
      ],
      benefits: [
        'Menos mensagens repetidas por cada anúncio',
        'Candidatos que sabem exatamente o que enviar',
        'Comparação mais simples entre candidatos',
        'Menos tempo para fechar o arrendamento',
      ],
      pricingNote:
        'Ainda estamos em acesso antecipado: os preços definitivos serão confirmados antes do lançamento. Inscreva-se para garantir as condições iniciais.',
      faqs: [
        { q: 'Posso partilhar o mesmo link com vários candidatos?', a: 'Sim, cada pessoa que o abre carrega os seus próprios documentos separadamente.' },
        { q: 'Os candidatos precisam de criar uma conta?', a: 'Não. Abrem o link e carregam os documentos diretamente, sem registo.' },
        {
          q: 'O que acontece se receber muitos candidatos?',
          a: 'Pode ver o estado de cada um a partir do mesmo processo, sem abrir conversas separadas.',
        },
        {
          q: 'Quando estará disponível para todos?',
          a: 'Já pode experimentá-lo com dados fictícios nesta página; o acesso antecipado dá-lhe prioridade quando abrirmos o produto completo.',
        },
      ],
      finalCta: 'Experimente agora com um processo de arrendamento fictício',
    },
  },

  pricing: {
    title: 'Preços indicativos',
    intro:
      'Preços provisórios em EUR por mês + IVA, enquanto validamos o produto. Sem cobrança nem compromisso ao inscrever-se no acesso antecipado.',
    prelaunchNote: 'Pré-lançamento — preços sujeitos a alterações antes do lançamento.',
    plans: [
      {
        id: 'starter',
        name: 'Starter',
        price: '29€/mês',
        features: ['1 utilizador', '10 processos ativos', 'Modelos, links e acompanhamento'],
        cta: 'Escolher Starter',
      },
      {
        id: 'professional',
        name: 'Professional',
        price: '49€/mês',
        features: ['3 utilizadores', '50 processos ativos', 'Lembretes e personalização'],
        cta: 'Escolher Professional',
        highlighted: true,
      },
      {
        id: 'business',
        name: 'Business',
        price: '99€/mês',
        features: ['10 utilizadores', '200 processos ativos', 'Equipas e permissões avançadas'],
        cta: 'Escolher Business',
      },
    ],
  },

  earlyAccess: {
    title: 'Acesso antecipado',
    intro: 'Inscreva-se para ser um dos primeiros a experimentar o InverDocs. Sem custo nem compromisso.',
    emailLabel: 'E-mail profissional',
    sectorLabel: 'Setor',
    sectorOptions: {
      realEstate: 'Imobiliárias',
      mortgage: 'Intermediários de crédito',
      property: 'Administradores de condomínios',
      accounting: 'Contabilidades',
      landlord: 'Proprietário particular',
      other: 'Outro',
    },
    planLabel: 'Plano de interesse (opcional)',
    planOptions: {
      unknown: 'Ainda não sei',
      starter: 'Starter',
      professional: 'Professional',
      business: 'Business',
    },
    consentText:
      'Ao enviar, você concorda que entremos em contacto sobre o InverDocs. Não partilharemos o seu e-mail com terceiros.',
    submitLabel: 'Enviar',
    successTitle: 'Obrigado!',
    successBody: 'Registámos o seu interesse. Entraremos em contacto quando abrirmos o acesso antecipado.',
    verificationNote: 'Vamos enviar-te um email para confirmar o teu endereço. Não partilhamos o teu email com terceiros.',
    errorGeneric: 'Não foi possível enviar o formulário. Tenta novamente dentro de alguns minutos.',
  },

  features: {
    title: 'Funcionalidades',
    intro: 'O que torna o InverDocs útil desde o primeiro processo.',
    items: [
      {
        title: 'Modelos por setor',
        body: 'Escolha o modelo do seu setor e comece com os documentos que já sabe que vai precisar.',
      },
      {
        title: 'Um link único revogável',
        body: 'Um link por processo, sem conta para o cliente, revogável quando for preciso.',
      },
      {
        title: 'Acompanhamento em tempo real',
        body: 'Veja o estado de cada processo e o que falta, sem precisar perguntar.',
      },
      {
        title: 'Lembretes automáticos',
        body: 'Disponível nos planos Professional e Business: lembretes para o cliente não se esquecer.',
      },
      {
        title: 'Equipas e permissões',
        body: 'Disponível no plano Business: vários utilizadores com permissões diferenciadas.',
      },
    ],
  },

  security: {
    title: 'Segurança',
    intro: 'Separamos claramente o que já é real hoje (este site) do que está previsto para o futuro produto.',
    currentTitle: 'Neste site, hoje',
    currentItems: [
      'Ligação cifrada (HTTPS) servida pela Cloudflare.',
      'O formulário de acesso antecipado já guarda os seus dados e envia um email de verificação real, com links de utilização única que expiram ao fim de 24 horas.',
      'Cabeçalhos de segurança básicos (política de conteúdo, HSTS) em todo o site.',
      'O nosso painel de administração interno já está protegido com autenticação forte (Cloudflare Access) e tokens verificados em cada pedido.',
      'Sem contas de utilizador públicas nem palavras-passe nesta fase.',
    ],
    plannedTitle: 'Previsto para o futuro produto (ainda não implementado)',
    plannedItems: [
      'Os seus documentos seriam guardados no seu próprio Drive, OneDrive ou Dropbox — não nos nossos servidores.',
      'Proteção anti-robôs (Turnstile) em modo de produção — hoje configurada apenas em modo de teste.',
      'Minimização de dados, registos sem informação sensível, e uma política de conservação e eliminação configurável.',
    ],
    disclaimer: 'Não afirmamos nenhuma certificação nem auditoria externa — ainda não foi realizada nenhuma.',
  },

  about: {
    title: 'Sobre o InverDocs',
    body: 'O InverDocs nasce na Catalunha para resolver um problema muito concreto: a recolha de documentos junto dos clientes consome demasiado tempo a profissionais de setores como o imobiliário, a intermediação de crédito, a administração de condomínios e a contabilidade. Estamos em fase de validação: antes de construir o produto completo, queremos confirmar convosco que vale a pena fazê-lo. Ainda não somos uma equipa ampla nem temos histórico — esse é, deliberadamente, o ponto de partida.',
  },

  howItWorks: {
    title: 'Como funciona',
    intro: 'Três passos, sem que o seu cliente precise de criar conta.',
  },

  integrationsPage: {
    title: 'Armazenamento e integrações',
    intro: 'Os documentos são guardados no seu próprio espaço, não no nosso.',
  },

  contact: {
    title: 'Contacto',
    intro: 'Escreva-nos diretamente; somos uma pequena empresa em fase de validação, por isso respondemos nós próprios.',
    emailLabel: 'Email',
    note: 'Ainda não temos uma equipa de suporte ampla nem um tempo de resposta garantido — responderemos assim que possível.',
  },

  demo: {
    title: 'Demonstração interativa',
    intro: 'Experimente o fluxo completo com um processo fictício. Nenhum ficheiro real é carregado e nenhum dado real é pedido.',
    caseLabel: 'Processo fictício',
    caseName: 'Arrendamento — Apartamento no Eixample, 3º andar',
    createLinkButton: 'Criar o link fictício',
    linkLabel: 'Link fictício para o inquilino',
    linkValue: 'inverdocs.com/d/demo-7f3a2b',
    docsTitle: 'Documentos solicitados (fictícios)',
    docs: [
      { id: 'id', label: 'Cartão de cidadão ou passaporte' },
      { id: 'payslips', label: 'Últimos 3 recibos de vencimento' },
      { id: 'contract', label: 'Contrato de trabalho' },
      { id: 'guarantee', label: 'Fiança bancária ou fiador' },
    ],
    statusPending: 'Pendente',
    statusReceived: 'Recebido',
    sendButton: 'Enviar o link (simulado)',
    progressTitle: 'Progresso do processo',
    markReceivedHint: 'Clique num documento para simular que foi recebido.',
    reminderButton: 'Enviar um lembrete (simulado)',
    reminderSent: 'Lembrete simulado enviado — não foi enviado nenhum email real.',
    reviewTitle: 'Revisão',
    reviewComplete: 'Todos os documentos fictícios estão marcados como recebidos. Pode marcar o processo como revisto.',
    reviewPending: 'Ainda faltam documentos por receber.',
    resetButton: 'Reiniciar a demonstração',
    disclaimer:
      'Esta demonstração é totalmente local: nenhum ficheiro é carregado, nenhum dado é guardado ou enviado, e não representa nenhum cliente ou processo real.',
  },

  playground: {
    fictitiousBadge: 'Documento fictício — sem validade',
    create: {
      title: 'Criar um processo de teste',
      intro:
        'Este processo é real na nossa base de dados de teste, mas nenhum documento é: tudo é fictício. Vai receber dois links: um para si e outro para o cliente.',
      templateLabel: 'Tipo de processo',
      titleLabel: 'Nome do processo',
      titlePlaceholder: 'Ex. Apartamento no Eixample, 3º andar',
      submitButton: 'Criar o processo',
      submitting: 'A criar...',
      disclaimer: 'Não é pedido nenhum dado real nem documento real. Não é preciso registo.',
      errorGeneric: 'Não foi possível criar o processo. Tente novamente.',
      previewLabel: 'Documentos que serão pedidos ao cliente:',
      customizeButton: 'Personalizar os documentos',
      useTemplateButton: 'Voltar ao modelo',
      customDocLabelPlaceholder: 'Ex. Último recibo de vencimento',
      customQuantityLabel: 'Quantidade',
      addDocumentButton: 'Adicionar um documento',
      removeDocumentLabel: 'Remover',
      customEmptyError: 'Adicione pelo menos um documento.',
    },
    templates: {
      rental: {
        label: 'Arrendamento',
        defaultTitle: 'Arrendamento — Apartamento no Eixample',
        documents: ['Cartão de cidadão ou passaporte do inquilino', 'Comprovativo de rendimentos', 'Registo de emprego', 'Fiança bancária ou fiador'],
      },
      sale: {
        label: 'Compra e venda',
        defaultTitle: 'Compra e venda — Apartamento no centro',
        documents: ['Cartão de cidadão ou passaporte do vendedor', 'Certidão do registo predial', 'Certificado energético', 'Último recibo do IMI'],
      },
      mortgage: {
        label: 'Intermediação de crédito habitação',
        defaultTitle: 'Crédito habitação — Novo cliente',
        documents: ['Cartão de cidadão ou passaporte', 'Últimos 3 recibos de vencimento', 'Registo de emprego', 'Extrato bancário dos últimos 3 meses'],
      },
      management: {
        label: 'Gestão de imóveis',
        defaultTitle: 'Gestão — Novo processo',
        documents: ['Cartão de cidadão ou passaporte', 'Escritura do imóvel', 'Último recibo do IMI', 'Certificado de residência'],
      },
    },
    created: {
      title: 'Processo criado',
      intro: 'Guarde estes dois links: não poderão ser mostrados novamente.',
      ownerLinkLabel: 'O seu link (painel de gestão)',
      clientLinkLabel: 'Link para o cliente',
      copyButton: 'Copiar',
      copiedLabel: 'Copiado',
      openOwnerButton: 'Abrir o painel',
    },
    manage: {
      title: 'Painel de gestão',
      clientLinkLabel: 'Link para o cliente',
      refreshButton: 'Atualizar',
      deleteButton: 'Eliminar o processo',
      deleteConfirm: 'Eliminar este processo de teste? Esta ação não pode ser desfeita.',
      statusPending: 'Pendente',
      statusReceived: 'Recebido',
      statusApproved: 'Aprovado',
      statusRejected: 'Rejeitado',
      approveButton: 'Aprovar',
      rejectButton: 'Rejeitar',
      rejectionReasonLabel: 'Motivo da rejeição',
      rejectionReasonPlaceholder: 'Ex. Documento ilegível',
      noDocumentsYet: 'O cliente ainda não anexou nenhum documento.',
      errorNotFound: 'Este processo não existe ou o link está incorreto.',
      errorExpired: 'Este processo de teste expirou.',
    },
    client: {
      title: 'Documentos solicitados',
      intro: 'Anexe cada documento fictício para simular o envio. Nenhum ficheiro real é carregado.',
      attachButton: 'Anexar (fictício)',
      attaching: 'A anexar...',
      statusPending: 'Pendente',
      statusReceived: 'Enviado',
      statusApproved: 'Aprovado',
      statusRejected: 'Rejeitado — envie novamente',
      rejectionReasonPrefix: 'Motivo: ',
      errorNotFound: 'Este link não existe ou está incorreto.',
      errorExpired: 'Este link expirou.',
    },
  },

  legalDraftNotice:
    'Esta página é um rascunho: ainda falta confirmar a identidade legal do responsável pelo tratamento (nome ou razão social, NIF e morada). Será atualizada antes do lançamento real.',

  legalNotice: {
    title: 'Aviso legal',
    updated: 'Última atualização: 4 de dezembro de 2026',
    sections: [
      {
        heading: 'Identificação do titular',
        body: 'Titular pendente de confirmação (nome ou razão social, NIF e morada). Enquanto esta informação não estiver confirmada, este site encontra-se em fase de pré-lançamento e validação, e não deve ser considerado um serviço comercial plenamente operacional. Podes contactar-nos em hola@inverdocs.com.',
      },
      {
        heading: 'Objeto',
        body: 'Este site (inverdocs.com) apresenta a InverDocs, um projeto em fase de validação comercial. Ainda não oferece o produto completo descrito: é uma página de apresentação com um formulário de acesso antecipado para recolher interesse real de profissionais dos setores imobiliário, de intermediação de crédito, de administração de condomínios, de contabilidade e de arrendamento particular.',
      },
      {
        heading: 'Condições de utilização',
        body: 'A utilização deste site implica a aceitação destas condições. Comprometes-te a fazer um uso lícito do mesmo, sem prejudicar os direitos de terceiros nem o funcionamento do site. Não é permitido introduzir dados de terceiros sem o seu consentimento, nem utilizar o formulário de acesso antecipado para fins diferentes dos previstos.',
      },
      {
        heading: 'Propriedade intelectual',
        body: 'Os conteúdos deste site (textos, design, marca e logótipo InverDocs) pertencem ao seu criador e não podem ser reproduzidos, distribuídos nem modificados sem autorização, exceto quando a lei o permita expressamente.',
      },
      {
        heading: 'Responsabilidade',
        body: 'A demo interativa utiliza dados e documentos fictícios: nenhum ficheiro real é carregado, guardado ou enviado. Os preços apresentados são provisórios, indicativos e não contratáveis enquanto o produto estiver em fase de validação. Não se garante a disponibilidade contínua do site nem a ausência total de erros.',
      },
      {
        heading: 'Lei aplicável',
        body: 'Estas condições regem-se pela legislação espanhola. Para qualquer litígio, as partes submetem-se aos tribunais competentes segundo a normativa aplicável.',
      },
    ],
  },

  privacyPolicy: {
    title: 'Política de privacidade',
    updated: 'Última atualização: 4 de dezembro de 2026',
    sections: [
      {
        heading: 'Responsável pelo tratamento',
        body: 'Responsável pendente de confirmação (nome ou razão social, NIF e morada). Enquanto esta informação não estiver confirmada, podes dirigir qualquer questão sobre privacidade a hola@inverdocs.com.',
      },
      {
        heading: 'Que dados tratamos',
        body: 'Quando te inscreves no acesso antecipado, tratamos: o teu email, o setor profissional indicado, o idioma e, opcionalmente, o plano pelo qual demonstras interesse. Também registamos dados técnicos de atribuição (fonte, campanha, página de entrada) se chegares através de um link com parâmetros de rastreio, e o teu endereço IP de forma temporária para prevenir abuso do formulário (limite de pedidos e verificação anti-robôs).',
      },
      {
        heading: 'Finalidade e base jurídica',
        body: 'Tratamos estes dados para gerir a lista de acesso antecipado, contactar-te sobre o projeto e, se o indicares expressamente, para te considerar candidato a uma entrevista ou piloto. A base jurídica é o teu consentimento explícito ao marcar a casa correspondente no formulário.',
      },
      {
        heading: 'Conservação',
        body: 'Conservamos os teus dados enquanto possam ser úteis para te contactar sobre o acesso antecipado, ou até que solicites a sua eliminação. Podes pedir a qualquer momento que eliminemos os teus dados escrevendo para hola@inverdocs.com; o pedido é gerido manualmente a partir do nosso painel interno.',
      },
      {
        heading: 'A quem cedemos os dados',
        body: 'Não vendemos nem cedemos os teus dados a terceiros para fins comerciais. Utilizamos fornecedores técnicos que têm acesso a eles como subcontratantes, apenas para prestar o serviço: Cloudflare (alojamento, base de dados e proteção anti-robôs Turnstile) e Resend (envio dos emails de verificação).',
      },
      {
        heading: 'Transferências internacionais',
        body: 'Alguns dos fornecedores acima podem processar dados em servidores fora do Espaço Económico Europeu, amparados nos mecanismos de transferência internacional em vigor (como as cláusulas contratuais-tipo da Comissão Europeia).',
      },
      {
        heading: 'Os teus direitos',
        body: 'Podes exercer a qualquer momento os teus direitos de acesso, retificação, eliminação, oposição, limitação e portabilidade escrevendo para hola@inverdocs.com. Também tens direito a apresentar reclamação junto da Agência Espanhola de Proteção de Dados (aepd.es) se considerares que os teus dados não foram tratados corretamente.',
      },
      {
        heading: 'Segurança',
        body: 'Os links de verificação de email são de utilização única, expiram ao fim de 24 horas e são gerados com um algoritmo criptograficamente seguro. O acesso ao nosso painel interno está protegido com autenticação em dois passos (Cloudflare Access) e é usado apenas pela equipa do projeto.',
      },
      {
        heading: 'Menores de idade',
        body: 'Este site não se destina a menores de 16 anos. Se tiveres menos desta idade, por favor não nos envies os teus dados.',
      },
      {
        heading: 'Alterações a esta política',
        body: 'Podemos atualizar esta política à medida que o projeto avança; a data da última atualização aparece no topo desta página.',
      },
    ],
  },

  notFound: {
    title: 'Página não encontrada',
    body: 'Esta página não existe ou foi movida.',
    cta: 'Voltar ao início',
  },

  verify: {
    title: 'Confirma o teu email',
    intro: 'Para terminares a inscrição no acesso antecipado, confirma que este email é teu.',
    confirmButton: 'Confirmar email',
    successTitle: 'Email confirmado',
    successBody: 'Obrigado, o teu email já está verificado.',
    errorTitle: 'Link inválido ou expirado',
    errorBody: 'Este link já não é válido. Podes pedir um novo com o teu email.',
    resendLabel: 'O teu email',
    resendButton: 'Reenviar link de confirmação',
    resendSent: 'Se o email existir no nosso sistema, enviámos-te um novo link.',
  },
} satisfies Dictionary;
