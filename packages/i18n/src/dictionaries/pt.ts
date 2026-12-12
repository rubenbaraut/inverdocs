import type { Dictionary } from '../types';

export default {
  languageSwitchLabel: 'Idioma',
  suggestionTemplate: 'Parece que você prefere {lang}. Quer ver esta página em {lang}?',
  suggestionAccept: 'Mudar',
  suggestionDismiss: 'Não, obrigado',

  nav: {
    patrimonio: 'Patrimônio',
    calendario: 'Calendário',
    inmobiliario: 'Imobiliário',
    demo: 'Demonstração',
    earlyAccess: 'Acesso privado',
    menuLabel: 'Abrir o menu',
  },

  footerNav: {
    libertadFinanciera: 'Liberdade financeira',
    documentos: 'Documentos',
    automatizacion: 'Automação',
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
    tagline: 'O seu patrimônio, não cem abas.',
    heroSubtitle:
      'Imóveis, contas, investimentos e prazos num só lugar — com um calendário que avisa antes que algo passe, não apenas um número parado.',
    ctaPrimary: 'Acesso privado',
    ctaSecondary: 'Como funciona',
    problemTitle: 'O seu patrimônio vive espalhado em dez lugares. E os prazos, em nenhum.',
    problemBody:
      'O imóvel, a conta do banco, os investimentos, o seguro para renovar: cada um no seu canto, sem que ninguém os olhe juntos. O resultado não é só desordem — é não saber, com certeza, como você está nem o que se aproxima.',
    stepsTitle: 'Como funciona',
    steps: [
      { title: 'Adicione o que você tem', body: 'Contas, imóveis, investimentos e dívidas — manualmente ou importados de onde já os acompanha.' },
      { title: 'Veja o conjunto', body: 'O seu patrimônio líquido, atualizado, com a sua evolução ao longo do tempo.' },
      {
        title: 'Nada escapa',
        body: 'O calendário avisa sobre vencimentos, renovações e prazos antes que cheguem.',
      },
    ],
    demoTitle: 'Demonstração interativa',
    demoBody: 'Veja como fica com dados fictícios, sem se registar nem inserir nada real.',
    demoCta: 'Experimentar a demonstração',
    topicsTitle: 'O que você vai encontrar',
    topicsBody:
      'Patrimônio, calendário, imobiliário e documentos: cada peça por si, e todas juntas quando precisar.',
    topicsOtherTitle: 'Tens um caso diferente?',
    topicsOtherBody: 'Escreve-nos diretamente — dizemos-te se encaixa.',
    benefitsTitle: 'Por que o InverDocs',
    benefits: [
      {
        title: 'Um só lugar, não dez',
        body: 'Todo o seu patrimônio numa só vista, em vez de saltar de app em app.',
      },
      {
        title: 'Um calendário, não só um número',
        body: 'O que o distingue de uma simples calculadora de patrimônio: avisos de prazos, não só uma cifra estática.',
      },
      {
        title: 'Os seus dados, sob o seu controlo',
        body: 'Você decide o que entra e quem vê — sem partilhar com mais ninguém.',
      },
      {
        title: 'Gratuito para uso pessoal',
        body: 'Pensado para você, não para lhe vender um plano superior.',
      },
    ],
    automationTitle: 'Automação prevista',
    automationBody: 'Importação dos seus bancos e corretoras, e lembretes automáticos de prazos — ainda não implementado.',
    automationCta: 'Ver o que está previsto',
    languagesTitle: 'No seu idioma',
    languagesBody: 'Disponível em catalão, espanhol, inglês, francês, alemão, italiano e português.',
    faqTitle: 'Perguntas frequentes',
    faq: [
      {
        q: 'Já é um produto disponível?',
        a: 'Não. Estamos em fase de validação pré-lançamento; o acesso privado permite que você seja um dos primeiros quando abrirmos.',
      },
      {
        q: 'Custa alguma coisa?',
        a: 'É gratuito para uso pessoal. Não há plano pago previsto para este produto.',
      },
      { q: 'Inscrever-me implica algum compromisso?', a: 'Não. O acesso privado não tem custo nem compromisso.' },
    ],
    finalCtaTitle: 'Quer ser um dos primeiros?',
    finalCtaBody: 'Inscreva-se no acesso privado — sem custo nem compromisso.',
    finalCtaButton: 'Acesso privado',
  },

  topics: {
    patrimonio: {
      name: 'Patrimônio',
      tagline: 'Tudo o que você tem, num único número verdadeiro.',
      intro:
        'O patrimônio líquido é a soma do que você tem menos o que deve — contas, imóveis, investimentos e dívidas juntos, não cada um por si.',
      painPoints: [
        'O seu imóvel está num caderno, os investimentos noutra app e o saldo da conta na cabeça',
        'Você não sabe se está melhor ou pior do que há seis meses, apenas sente',
        'Calcular à mão todas as vezes faz com que nunca o faça',
      ],
      useCases: [
        'Você adiciona o imóvel, as contas e os investimentos: vê o seu patrimônio líquido na hora.',
        'Volta um mês depois: vê se subiu ou desceu, e porquê.',
        'Compara ativos e dívidas separadamente para saber para onde vai.',
      ],
      howItWorks: [
        { title: 'Adicione os seus ativos', body: 'Contas, imóveis, investimentos e outros bens, um a um.' },
        { title: 'Adicione as suas dívidas', body: 'Hipoteca, empréstimos e outras dívidas pendentes.' },
        { title: 'Veja a evolução', body: 'O patrimônio líquido calcula-se sozinho, com o histórico guardado.' },
      ],
      benefits: [
        'Um único número que realmente resume como você está',
        'Evolução ao longo do tempo, não só uma fotografia fixa',
        'Ativos e dívidas separados, para entender de onde vem o número',
        'Você decide o que entra — sem ligar contas se não quiser',
      ],
      faqs: [
        {
          q: 'Tenho de ligar os meus bancos para usar isto?',
          a: 'Não. Pode inserir os valores manualmente; a importação automática é um plano futuro, não um requisito.',
        },
        {
          q: 'Quem pode ver o meu patrimônio?',
          a: 'Só você, a menos que convide explicitamente outra pessoa para o ver.',
        },
        {
          q: 'Serve para casais ou só para uma pessoa?',
          a: 'Hoje está pensado para uma pessoa; partilhá-lo com outra pessoa é um plano futuro.',
        },
      ],
      cta: 'Ver como funciona o patrimônio',
      finalCta: 'Experimente agora com dados fictícios',
    },
    calendario: {
      name: 'Calendário',
      tagline: 'O que o distingue de uma simples calculadora.',
      intro:
        'Saber quanto você tem não basta: é preciso saber o que vence e quando. O calendário financeiro avisa sobre prazos antes que cheguem.',
      painPoints: [
        'Você descobre que um seguro foi renovado quando já lhe cobraram',
        'Cada prazo financeiro vive num canto diferente — o telefone, o e-mail, a cabeça',
        'Você descobre um vencimento depois de já ter passado, não antes',
      ],
      useCases: [
        'Você anota quando termina um período de taxa fixa e recebe um aviso com margem.',
        'Adiciona a renovação dos seguros de casa e carro.',
        'Vê de uma vez todos os prazos financeiros do próximo mês.',
      ],
      howItWorks: [
        { title: 'Adicione um evento', body: 'Vencimento, renovação ou qualquer data financeira que lhe importe.' },
        { title: 'Escolha quando quer o aviso', body: 'Com margem suficiente para decidir, não no próprio dia.' },
        { title: 'Receba o lembrete', body: 'Avisamos antes de chegar a data.' },
      ],
      benefits: [
        'Nenhum vencimento o surpreende',
        'Todos os prazos financeiros num só calendário',
        'Avisos com a margem que você escolher',
        'A verdadeira diferença em relação a uma simples calculadora de patrimônio',
      ],
      faqs: [
        {
          q: 'Que tipo de lembretes posso adicionar?',
          a: 'Qualquer data financeira: vencimentos, renovações, pagamentos pontuais ou revisões que não queira esquecer.',
        },
        {
          q: 'Vou receber os avisos por e-mail?',
          a: 'Previsto, ainda não implementado nesta fase de validação.',
        },
        {
          q: 'É isto que distingue o InverDocs de uma calculadora de patrimônio?',
          a: 'Sim — unir patrimônio e calendário num só lugar é exatamente o que queremos validar.',
        },
      ],
      cta: 'Ver como funciona o calendário',
      finalCta: 'Experimente agora com dados fictícios',
    },
    inmobiliario: {
      name: 'Imobiliário',
      tagline: 'O seu imóvel também é patrimônio, não só um lugar para viver.',
      intro:
        'Se você tem um imóvel próprio ou alugado, ele faz parte do seu patrimônio como qualquer outro ativo — com o seu próprio valor e as suas próprias datas.',
      painPoints: [
        'Você não sabe quanto vale realmente o seu imóvel hoje, só na compra',
        'A hipoteca vive separada do resto do seu patrimônio',
        'Se aluga um imóvel, acompanha isso numa folha separada',
      ],
      useCases: [
        'Você adiciona o seu imóvel próprio com o valor estimado atual.',
        'Liga-lhe a hipoteca pendente como dívida associada.',
        'Se o aluga, acompanha os rendimentos dentro do mesmo patrimônio.',
      ],
      howItWorks: [
        { title: 'Adicione o imóvel', body: 'Valor estimado, e se é próprio ou alugado.' },
        { title: 'Ligue-o à dívida', body: 'A hipoteca pendente é subtraída automaticamente do valor.' },
        { title: 'Acompanhe a evolução', body: 'Veja como muda o seu peso dentro do seu patrimônio total.' },
      ],
      benefits: [
        'O seu imóvel, integrado com o resto do patrimônio, não separado',
        'Hipoteca e valor do imóvel juntos, não em dois lugares',
        'Uma só vista se tiver mais de um imóvel',
        'Base para decidir vender, alugar ou manter',
      ],
      faqs: [
        {
          q: 'Como se atualiza o valor do imóvel?',
          a: 'Hoje, manualmente. Uma atualização automática baseada em dados de mercado é um plano futuro, ainda não implementado.',
        },
        {
          q: 'Posso adicionar mais de um imóvel?',
          a: 'Sim, cada imóvel adiciona-se separadamente com o seu próprio valor e dívida.',
        },
        {
          q: 'Serve se eu alugo, não sou proprietário?',
          a: 'Sim, pode acompanhar os rendimentos de aluguel mesmo sem possuir nenhum imóvel.',
        },
      ],
      cta: 'Ver como funciona o imobiliário',
      finalCta: 'Experimente agora com dados fictícios',
    },
    libertadFinanciera: {
      name: 'Liberdade financeira',
      tagline: 'Saber para onde você vai, não só onde está agora.',
      intro:
        'Um objetivo financeiro sem data e número concretos fica apenas numa boa intenção. Defina-o e acompanhe o progresso real.',
      painPoints: [
        'Você tem uma ideia vaga de poupar mais, sem nenhuma cifra nem data',
        'Não sabe se o seu ritmo atual o leva até lá ou não',
        'Cada "objetivo" acaba como resolução de ano novo esquecida em fevereiro',
      ],
      useCases: [
        'Você define um objetivo de patrimônio líquido para uma data concreta.',
        'Vê o progresso real até esse objetivo, atualizado com o seu patrimônio.',
        'Ajusta o objetivo se a sua situação mudar.',
      ],
      howItWorks: [
        { title: 'Defina o objetivo', body: 'Uma cifra de patrimônio líquido e uma data para a alcançar.' },
        { title: 'Acompanhe o progresso', body: 'Compara-se automaticamente com o seu patrimônio atual.' },
        { title: 'Ajuste o rumo', body: 'Se se desviar, vê isso a tempo de corrigir.' },
      ],
      benefits: [
        'Um objetivo com cifra e data, não só uma boa intenção',
        'Progresso visível, não uma sensação vaga',
        'Baseado no seu patrimônio real, não numa estimativa separada',
        'Deixa-o ver se o seu ritmo atual é suficiente',
      ],
      faqs: [
        {
          q: 'Posso ter mais de um objetivo ao mesmo tempo?',
          a: 'Previsto, ainda não implementado nesta fase de validação.',
        },
        {
          q: 'Isto é uma calculadora de investimentos?',
          a: 'Não. Não fazemos projeções nem recomendações de investimento — apenas acompanhamos o progresso até à cifra que você definir.',
        },
        {
          q: 'O que preciso para começar?',
          a: 'Ter o seu patrimônio líquido inserido; a partir daí, só é preciso definir a cifra e a data.',
        },
      ],
      cta: 'Ver como funciona a liberdade financeira',
      finalCta: 'Experimente agora com dados fictícios',
    },
    documentos: {
      name: 'Documentos',
      tagline: 'Os papéis importantes, não perdidos entre e-mails.',
      intro:
        'Cartão de cidadão, escrituras, seguros, recibos de vencimento: os documentos que acompanham o seu patrimônio, guardados no seu próprio espaço, não no nosso servidor.',
      painPoints: [
        'A escritura do seu imóvel está num e-mail de há três anos, se a encontrar',
        'Cada documento importante vive num lugar diferente',
        'Você não sabe se tem todos os papéis que lhe poderiam pedir',
      ],
      docExamples: ['Cartão de cidadão ou passaporte', 'Escritura de propriedade', 'Apólice de seguro de casa', 'Recibo de vencimento ou comprovativo de rendimentos'],
      useCases: [
        'Você liga a escritura do imóvel ao próprio imóvel no seu patrimônio.',
        'Guarda a apólice do seguro com a data de renovação no calendário.',
        'Tem o cartão de cidadão e outros documentos básicos à mão quando precisa.',
      ],
      howItWorks: [
        { title: 'Carregue o documento', body: 'É guardado no seu próprio espaço de armazenamento, não no nosso servidor.' },
        { title: 'Ligue-o', body: 'Associa-o ao ativo ou dívida correspondente.' },
        { title: 'Encontre-o quando precisar', body: 'Um só lugar, não dez e-mails ou pastas diferentes.' },
      ],
      benefits: [
        'Documentos guardados no seu próprio Drive, OneDrive ou Dropbox',
        'Ligados ao patrimônio, não dispersos',
        'Um só lugar para os encontrar, não uma busca no e-mail',
        'Nunca guardados nos nossos servidores',
      ],
      faqs: [
        {
          q: 'Onde ficam guardados os meus documentos?',
          a: 'Previsto: no seu próprio Drive, OneDrive ou Dropbox — ainda não implementado nesta fase de validação.',
        },
        {
          q: 'Outra pessoa pode ver os meus documentos?',
          a: 'Não, a menos que você decida isso explicitamente.',
        },
        {
          q: 'Que tipo de documentos posso guardar?',
          a: 'Qualquer documento relacionado com o seu patrimônio: identidade, propriedade, seguros ou rendimentos, entre outros.',
        },
      ],
      cta: 'Ver como funcionam os documentos',
      finalCta: 'Experimente agora com dados fictícios',
    },
    automatizacion: {
      name: 'Automação',
      tagline: 'Deixe o sistema lembrar-se por você, não o contrário.',
      intro:
        'Importar dados dos seus bancos e receber lembretes automáticos de prazos — para que manter o patrimônio atualizado não seja mais uma tarefa pendente.',
      painPoints: [
        'Atualizar o patrimônio à mão todos os meses é uma tarefa sempre adiada',
        'Os avisos de prazos dependem de você se lembrar',
        'Cada banco ou corretora tem o seu próprio formato, difícil de combinar',
      ],
      useCases: [
        'Você importa o saldo das suas contas em vez de o inserir à mão todas as vezes.',
        'Recebe um lembrete automático antes de uma renovação vencer.',
        'O patrimônio mantém-se atualizado sem pensar nisso todas as semanas.',
      ],
      howItWorks: [
        { title: 'Conecte ou importe', body: 'Dos seus bancos e corretoras, quando disponível.' },
        { title: 'Defina os avisos', body: 'Que prazos quer que lhe lembrem e com que margem.' },
        { title: 'Deixe funcionar sozinho', body: 'O patrimônio e o calendário mantêm-se atualizados por você.' },
      ],
      benefits: [
        'Menos inserção manual de dados',
        'Lembretes que não dependem da sua memória',
        'Patrimônio atualizado sem trabalho semanal',
        'Pensado para crescer com mais bancos e corretoras',
      ],
      faqs: [
        {
          q: 'Já se pode importar dados automaticamente?',
          a: 'Ainda não. É um dos planos previstos para o futuro produto, não disponível nesta fase de validação.',
        },
        {
          q: 'Com que bancos vai funcionar?',
          a: 'Ainda não decidimos — depende do interesse real que validarmos através do acesso privado.',
        },
        {
          q: 'E se eu preferir inserir tudo à mão?',
          a: 'Sem problema, a inserção manual continuará sempre a ser uma opção.',
        },
      ],
      cta: 'Ver como funciona a automação',
      finalCta: 'Experimente agora com dados fictícios',
    },
  },

  topicLabels: {
    useCases: 'Casos de uso',
    howItWorks: 'Como funciona',
    benefits: 'Benefícios',
    faq: 'Perguntas frequentes',
    documentsPreview: 'Exemplo de documentos',
  },

  earlyAccess: {
    title: 'Acesso privado',
    intro: 'Inscreva-se para ser um dos primeiros a experimentar o InverDocs. Sem custo nem compromisso.',
    emailLabel: 'Endereço de e-mail',
    consentText:
      'Ao enviar, você concorda que entremos em contacto sobre o InverDocs. Não partilharemos o seu e-mail com terceiros.',
    submitLabel: 'Enviar',
    successTitle: 'Obrigado!',
    successBody: 'Registámos o seu interesse. Entraremos em contacto quando abrirmos o acesso privado.',
    verificationNote: 'Vamos enviar-te um email para confirmar o teu endereço. Não partilhamos o teu email com terceiros.',
    errorGeneric: 'Não foi possível enviar o formulário. Tenta novamente dentro de alguns minutos.',
  },

  security: {
    title: 'Segurança',
    intro: 'Separamos claramente o que já é real hoje (este site) do que está previsto para o futuro produto.',
    currentTitle: 'Neste site, hoje',
    currentItems: [
      'Ligação cifrada (HTTPS) servida pela Cloudflare.',
      'O formulário de acesso privado já guarda os seus dados e envia um email de verificação real, com links de utilização única que expiram ao fim de 24 horas.',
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
    body: 'O InverDocs nasce na Catalunha para resolver um problema muito concreto: o seu patrimônio vive espalhado em dez lugares diferentes, e os prazos que o acompanham (renovações, vencimentos) em nenhum. Queremos reuni-lo num só lugar, gratuito para uso pessoal. Estamos em fase de validação: antes de construir o produto completo, queremos confirmar convosco que vale a pena fazê-lo. Ainda não somos uma equipa ampla nem temos histórico — esse é, deliberadamente, o ponto de partida.',
  },


  contact: {
    title: 'Contacto',
    intro: 'Escreva-nos diretamente; somos uma pequena empresa em fase de validação, por isso respondemos nós próprios.',
    emailLabel: 'Email',
    note: 'Ainda não temos uma equipa de suporte ampla nem um tempo de resposta garantido — responderemos assim que possível.',
  },


  demo: {
    title: 'Demonstração interativa',
    intro: 'Veja como ficariam o seu patrimônio e o seu calendário financeiro, com dados fictícios.',
    fictitiousBadge: 'Dados fictícios',
    netWorthLabel: 'Patrimônio líquido (fictício)',
    netWorthValue: '184.300 €',
    netWorthCaption: 'Soma de ativos (imóvel, contas, investimentos) menos dívidas (hipoteca pendente).',
    calendarTitle: 'Próximos prazos (fictícios)',
    events: [
      { label: 'Renovação do seguro de casa', when: 'Em 12 dias' },
      { label: 'Revisão da taxa de juro da hipoteca', when: 'Em 1 mês' },
      { label: 'Vencimento de um depósito a prazo', when: 'Em 2 meses' },
    ],
    disclaimer:
      'Esta demonstração é totalmente estática: nenhum dado real é registado e não representa o patrimônio de nenhuma pessoa real.',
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

  auth: {
    fields: {
      email: 'Endereço de email',
      password: 'Palavra-passe',
      newPassword: 'Nova palavra-passe',
      mfaCode: 'Código de verificação (6 dígitos)',
    },
    login: {
      title: 'Entrar',
      intro: 'Acede à tua conta privada InverDocs.',
      submit: 'Entrar',
      googleButton: 'Continuar com o Google',
      forgotLink: 'Esqueceste a palavra-passe?',
      registerPrompt: 'Ainda não tens conta?',
      registerLink: 'Pedir acesso',
      errorInvalidCredentials: 'Email ou palavra-passe incorretos.',
      errorMfaRequired: 'Introduz o código de verificação da tua app de autenticação.',
      errorMfaInvalid: 'Código de verificação incorreto.',
      errorEmailNotVerified: 'Ainda não confirmaste o teu email. Verifica a tua caixa de entrada.',
      errorRateLimited: 'Demasiadas tentativas. Tenta novamente dentro de alguns minutos.',
      errorGeneric: 'Não foi possível entrar. Tenta novamente.',
    },
    register: {
      title: 'Pedir acesso',
      intro: 'O InverDocs é gratuito e de acesso privado enquanto validamos o produto. Se o teu email estiver na lista de acesso, podes criar a conta aqui.',
      submit: 'Criar conta',
      googleButton: 'Continuar com o Google',
      loginPrompt: 'Já tens conta?',
      loginLink: 'Entrar',
      privacyNote: 'Ao criares uma conta aceitas o tratamento dos teus dados descrito na política de privacidade.',
      success: 'Conta criada. Verifica o teu email para a confirmar antes de entrares.',
      errorNotAllowlisted: 'Este email ainda não tem acesso privado. Se quiseres participar na validação, escreve-nos a partir da página de contacto.',
      errorRateLimited: 'Demasiadas tentativas. Tenta novamente dentro de alguns minutos.',
      errorGeneric: 'Não foi possível criar a conta. Tenta novamente.',
    },
    forgotPassword: {
      title: 'Recupera a palavra-passe',
      intro: 'Introduz o teu email e enviamos-te um link para repor a palavra-passe.',
      submit: 'Enviar link',
      sent: 'Se o email existir, receberás um link para repor a palavra-passe em poucos minutos.',
      backToLogin: 'Voltar ao login',
    },
    resetPassword: {
      title: 'Repõe a palavra-passe',
      intro: 'Escolhe uma nova palavra-passe para a tua conta.',
      submit: 'Repor palavra-passe',
      success: 'Palavra-passe atualizada. Já podes entrar com a nova palavra-passe.',
      invalid: 'Este link já não é válido ou expirou. Pede outro.',
      backToLogin: 'Voltar ao login',
    },
    verifyAccount: {
      title: 'Confirma a tua conta',
      intro: 'Prime o botão para confirmar o teu email e ativar a conta.',
      confirmButton: 'Confirmar conta',
      successTitle: 'Conta confirmada',
      successBody: 'Já podes entrar com o teu email e palavra-passe.',
      errorTitle: 'Link inválido',
      errorBody: 'Este link já não é válido ou expirou. Podes pedir outro abaixo.',
      resendLabel: 'O teu email',
      resendButton: 'Reenviar confirmação',
      resendSent: 'Se o email existir e ainda não estiver confirmado, receberás um novo link em poucos minutos.',
    },
    app: {
      welcomeTitle: 'Bem-vindo ao InverDocs',
      placeholderBody: 'Esta é a área privada. O património, o calendário e os documentos chegarão nas próximas fases — por agora só podes gerir a tua sessão e a verificação em dois passos.',
      logout: 'Terminar sessão',
      securityLink: 'Segurança da conta',
      mfaRequiredBanner: 'Como proprietário da conta, tens de ativar a verificação em dois passos para continuar.',
    },
    mfa: {
      setupTitle: 'Verificação em dois passos',
      setupIntro: 'Digitaliza este código com a tua app de autenticação (Google Authenticator, 1Password, etc.) ou introduz o segredo manualmente.',
      secretLabel: 'Segredo (introdução manual)',
      scanHint: 'Depois de adicionado, introduz o código de 6 dígitos mostrado pela app para o ativar.',
      codeLabel: 'Código de 6 dígitos',
      enableButton: 'Ativar verificação em dois passos',
      enabledNotice: 'A verificação em dois passos está ativa nesta conta.',
      requiredForOwner: 'Como proprietário da conta, não pode ser desativada.',
      disableTitle: 'Desativar verificação em dois passos',
      disableIntro: 'Confirma a tua palavra-passe para a desativar.',
      disablePasswordLabel: 'Palavra-passe atual',
      disableButton: 'Desativar',
      errorInvalidCode: 'Código incorreto. Tenta novamente.',
      errorInvalidPassword: 'Palavra-passe incorreta.',
    },
  },

  wealth: {
    nav: { dashboard: 'Resumo', assets: 'Ativos', liabilities: 'Passivos', movements: 'Movimentos' },
    common: {
      privacyShow: 'Mostrar valores',
      privacyHide: 'Ocultar valores',
      hiddenValue: '••••••',
      save: 'Guardar',
      cancel: 'Cancelar',
      add: 'Adicionar',
      archive: 'Arquivar',
      errorGeneric: 'Algo correu mal. Tenta novamente.',
      errorInvalidAmount: 'Introduz um valor válido.',
      today: 'hoje',
    },
    dashboard: {
      title: 'O teu património',
      netWorthLabel: 'Património líquido',
      totalAssetsLabel: 'Total de ativos',
      totalLiabilitiesLabel: 'Total de passivos',
      debtRatioLabel: 'Nível de endividamento',
      emptyState: 'Ainda não adicionaste nenhum ativo ou passivo.',
      assetsBreakdownTitle: 'Distribuição dos ativos',
      liabilitiesBreakdownTitle: 'Distribuição dos passivos',
      manageAssetsLink: 'Gerir ativos',
      manageLiabilitiesLink: 'Gerir passivos',
      manageMovementsLink: 'Gerir movimentos',
    },
    assetTypes: {
      inmueble: 'Imóvel',
      cuenta: 'Conta bancária',
      efectivo: 'Dinheiro',
      fondo: 'Fundo de investimento',
      etf: 'ETF',
      acciones: 'Ações',
      cripto: 'Criptomoedas',
      deposito: 'Depósito',
      pension: 'Plano de pensões',
      participacion_empresarial: 'Participação empresarial',
      otro: 'Outro',
    },
    liabilityTypes: { hipoteca: 'Hipoteca', prestamo: 'Empréstimo', otro: 'Outro' },
    assets: {
      title: 'Ativos',
      intro: 'Adiciona cada ativo que queiras acompanhar e atualiza o seu valor sempre que for preciso.',
      addButton: 'Adicionar ativo',
      nameLabel: 'Nome',
      typeLabel: 'Tipo',
      ownershipLabel: 'Titularidade (%)',
      valueLabel: 'Valor (€)',
      currentValueLabel: 'Valor atual',
      emptyState: 'Ainda não tens nenhum ativo registado.',
      archiveConfirm: 'Queres arquivar este ativo? Deixará de contar no património, mas o histórico mantém-se.',
      updateValueButton: 'Atualizar valor',
      valueDateLabel: 'Data do valor',
    },
    liabilities: {
      title: 'Passivos',
      intro: 'Adiciona cada dívida que queiras acompanhar e atualiza o saldo em dívida sempre que for preciso.',
      addButton: 'Adicionar passivo',
      nameLabel: 'Nome',
      typeLabel: 'Tipo',
      ownershipLabel: 'Titularidade (%)',
      valueLabel: 'Saldo em dívida (€)',
      currentValueLabel: 'Saldo atual',
      emptyState: 'Ainda não tens nenhum passivo registado.',
      archiveConfirm: 'Queres arquivar este passivo? Deixará de contar no património, mas o histórico mantém-se.',
      updateValueButton: 'Atualizar saldo',
      valueDateLabel: 'Data do saldo',
    },
    movements: {
      title: 'Movimentos',
      intro: 'Regista receitas, despesas, transferências e aportes. Transferências e aportes nunca contam como receita ou despesa.',
      addButton: 'Adicionar movimento',
      typeLabel: 'Tipo',
      amountLabel: 'Valor (€)',
      dateLabel: 'Data',
      assetLabel: 'Ativo relacionado',
      assetNone: 'Nenhum',
      categoryLabel: 'Categoria',
      noteLabel: 'Nota',
      principalLabel: 'Amortização (€)',
      interestLabel: 'Juros (€)',
      emptyState: 'Ainda não registaste nenhum movimento.',
      errorMortgageSplit: 'A amortização e os juros têm de somar o valor total.',
    },
    movementTypes: {
      income: 'Receita',
      expense: 'Despesa',
      transfer: 'Transferência entre os teus ativos',
      contribution: 'Aporte',
      withdrawal: 'Levantamento',
      mortgage_payment: 'Prestação da hipoteca',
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
        body: 'Este site (inverdocs.com) apresenta a InverDocs, um projeto em fase de validação: uma plataforma pessoal e gratuita de gestão de patrimônio e calendário financeiro. Ainda não oferece o produto completo descrito: é uma página de apresentação com um formulário de acesso privado para recolher interesse real de pessoas interessadas.',
      },
      {
        heading: 'Condições de utilização',
        body: 'A utilização deste site implica a aceitação destas condições. Comprometes-te a fazer um uso lícito do mesmo, sem prejudicar os direitos de terceiros nem o funcionamento do site. Não é permitido introduzir dados de terceiros sem o seu consentimento, nem utilizar o formulário de acesso privado para fins diferentes dos previstos.',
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
        body: 'Quando te inscreves no acesso privado, tratamos: o teu email e o idioma. Também registamos dados técnicos de atribuição (fonte, campanha, página de entrada) se chegares através de um link com parâmetros de rastreio, e o teu endereço IP de forma temporária para prevenir abuso do formulário (limite de pedidos e verificação anti-robôs).',
      },
      {
        heading: 'Finalidade e base jurídica',
        body: 'Tratamos estes dados para gerir a lista de acesso privado, contactar-te sobre o projeto e, se o indicares expressamente, para te considerar candidato a uma entrevista ou piloto. A base jurídica é o teu consentimento explícito ao marcar a casa correspondente no formulário.',
      },
      {
        heading: 'Conservação',
        body: 'Conservamos os teus dados enquanto possam ser úteis para te contactar sobre o acesso privado, ou até que solicites a sua eliminação. Podes pedir a qualquer momento que eliminemos os teus dados escrevendo para hola@inverdocs.com; o pedido é gerido manualmente a partir do nosso painel interno.',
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
    intro: 'Para terminares a inscrição no acesso privado, confirma que este email é teu.',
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
