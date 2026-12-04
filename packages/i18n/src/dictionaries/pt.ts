import type { Dictionary } from '../types';

export default {
  languageSwitchLabel: 'Idioma',
  suggestionTemplate: 'Parece que você prefere {lang}. Quer ver esta página em {lang}?',
  suggestionAccept: 'Mudar',
  suggestionDismiss: 'Não, obrigado',

  nav: {
    solutions: 'Soluções',
    pricing: 'Preços',
    earlyAccess: 'Acesso antecipado',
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
    sectorsTitle: 'Pensado para o seu setor',
    sectorsBody:
      'Cada setor tem os seus próprios documentos, prazos e dores de cabeça. O InverDocs se adapta ao seu, não o contrário.',
    sectorsCta: 'Ver todos os setores',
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
    prototypeNote:
      'Pré-visualização do formulário: o envio real será ativado quando o backend for conectado (Fase 5). Neste momento, nenhum dado é guardado ou enviado.',
  },
} satisfies Dictionary;
