import type { Dictionary } from '../types';

export default {
  languageSwitchLabel: 'Idioma',
  suggestionTemplate: 'Parece que prefieres {lang}. ¿Quieres ver esta página en {lang}?',
  suggestionAccept: 'Cambiar',
  suggestionDismiss: 'No, gracias',

  nav: {
    patrimonio: 'Patrimonio',
    calendario: 'Calendario',
    inmobiliario: 'Inmobiliario',
    demo: 'Demo',
    earlyAccess: 'Acceso privado',
    menuLabel: 'Abre el menú',
  },

  footerNav: {
    libertadFinanciera: 'Libertad financiera',
    documentos: 'Documentos',
    automatizacion: 'Automatización',
    security: 'Seguridad',
    about: 'Sobre nosotros',
    contact: 'Contacto',
  },

  footer: {
    identity: 'Hecho en Catalunya. Pensado para profesionales de cualquier lugar.',
    prelaunchNotice: 'InverDocs está en fase de prelanzamiento — todavía no es un producto disponible.',
  },

  home: {
    heroEyebrow: 'Prelanzamiento',
    tagline: 'Tu patrimonio, no cien pestañas.',
    heroSubtitle:
      'Pisos, cuentas, inversiones y plazos en un solo lugar — con un calendario que te avisa antes de que se te pase algo, no solo un número que se queda quieto.',
    ctaPrimary: 'Acceso privado',
    ctaSecondary: 'Cómo funciona',
    problemTitle: 'Tu patrimonio vive repartido en diez sitios. Y los plazos, en ninguno.',
    problemBody:
      'El piso, la cuenta del banco, las inversiones, el seguro que toca renovar: cada uno en su propio rincón, sin que nadie los mire juntos. El resultado no es solo desorden — es no saber, con certeza, cómo estás ni qué se te acerca.',
    stepsTitle: 'Cómo funciona',
    steps: [
      { title: 'Añade lo que tienes', body: 'Cuentas, inmuebles, inversiones y deudas — a mano o importando desde donde ya lo llevas.' },
      { title: 'Ve el conjunto', body: 'Tu patrimonio neto, actualizado, con su evolución a lo largo del tiempo.' },
      {
        title: 'Nada se te escapa',
        body: 'El calendario te avisa de vencimientos, renovaciones y plazos antes de que lleguen.',
      },
    ],
    demoTitle: 'Demo interactiva',
    demoBody: 'Mira cómo se ve con datos ficticios, sin registrarte ni introducir nada real.',
    demoCta: 'Prueba la demo',
    topicsTitle: 'Lo que encontrarás',
    topicsBody:
      'Patrimonio, calendario, inmobiliario y documentos: cada pieza por separado, y todas juntas cuando las necesites.',
    topicsOtherTitle: '¿Tienes un caso diferente?',
    topicsOtherBody: 'Escríbenos directamente — te contamos si encaja.',
    benefitsTitle: 'Por qué InverDocs',
    benefits: [
      {
        title: 'Un solo sitio, no diez',
        body: 'Tu patrimonio completo en una vista, en lugar de ir saltando de app en app.',
      },
      {
        title: 'Calendario, no solo un número',
        body: 'Lo que te distingue de una simple calculadora: avisos de plazos, no solo una cifra estática.',
      },
      {
        title: 'Tus datos, bajo tu control',
        body: 'Tú decides qué entra y quién lo ve — sin compartirlo con nadie más.',
      },
      {
        title: 'Gratis para uso personal',
        body: 'Pensado para ti, no para venderte un plan superior.',
      },
    ],
    automationTitle: 'Automatización prevista',
    automationBody: 'Importación desde tus bancos y brokers, y recordatorios automáticos de plazos — todavía no implementado.',
    automationCta: 'Ver qué está previsto',
    languagesTitle: 'En tu idioma',
    languagesBody: 'Disponible en catalán, castellano, inglés, francés, alemán, italiano y portugués.',
    faqTitle: 'Preguntas frecuentes',
    faq: [
      {
        q: '¿Ya es un producto disponible?',
        a: 'No. Estamos en fase de validación prelanzamiento; el acceso privado te permite ser de los primeros cuando abramos.',
      },
      {
        q: '¿Cuesta algo?',
        a: 'Es gratuito para uso personal. No hay plan de pago previsto para este producto.',
      },
      { q: '¿Apuntarme supone algún compromiso?', a: 'No. El acceso privado no tiene coste ni compromiso.' },
    ],
    finalCtaTitle: '¿Quieres ser de los primeros?',
    finalCtaBody: 'Apúntate al acceso privado — sin coste ni compromiso.',
    finalCtaButton: 'Acceso privado',
  },

  topics: {
    patrimonio: {
      name: 'Patrimonio',
      tagline: 'Todo lo que tienes, en una sola cifra de verdad.',
      intro:
        'El patrimonio neto es la suma de lo que tienes menos lo que debes — cuentas, inmuebles, inversiones y deudas juntos, no cada uno por su cuenta.',
      painPoints: [
        'Tienes el piso en una libreta, las inversiones en otra app y la cuenta del banco en la cabeza',
        'No sabes si vas mejor o peor que hace seis meses, solo lo notas',
        'Calcularlo a mano cada vez hace que no lo hagas nunca',
      ],
      useCases: [
        'Añades el piso, las cuentas y las inversiones: ves tu patrimonio neto al instante.',
        'Vuelves al cabo de un mes: ves si ha subido o bajado, y por qué.',
        'Comparas activos y deudas por separado para saber hacia dónde te mueves.',
      ],
      howItWorks: [
        { title: 'Añade tus activos', body: 'Cuentas, inmuebles, inversiones y otros bienes, uno a uno.' },
        { title: 'Añade tus deudas', body: 'Hipoteca, préstamos y otras deudas pendientes.' },
        { title: 'Ve la evolución', body: 'El patrimonio neto se calcula solo y se guarda su historial.' },
      ],
      benefits: [
        'Una sola cifra que resume cómo estás, de verdad',
        'Evolución a lo largo del tiempo, no solo una foto fija',
        'Activos y deudas por separado, para entender de dónde viene el número',
        'Tú decides qué entra — sin conectar cuentas si no quieres',
      ],
      faqs: [
        {
          q: '¿Tengo que conectar mis bancos para usarlo?',
          a: 'No. Puedes introducir los valores manualmente; la importación automática es un plan futuro, no un requisito.',
        },
        {
          q: '¿Quién puede ver mi patrimonio?',
          a: 'Solo tú, salvo que invites explícitamente a alguien más a verlo.',
        },
        {
          q: '¿Sirve para parejas o solo para una persona?',
          a: 'Hoy está pensado para una persona; compartirlo con alguien más es un plan futuro.',
        },
      ],
      cta: 'Ver cómo funciona el patrimonio',
      finalCta: 'Pruébalo ahora con datos ficticios',
    },
    calendario: {
      name: 'Calendario',
      tagline: 'Lo que te distingue de una simple calculadora.',
      intro:
        'No basta con saber cuánto tienes: hay que saber qué toca y cuándo. El calendario financiero te avisa de vencimientos y plazos antes de que lleguen.',
      painPoints: [
        'Te enteras de que un seguro se ha renovado cuando ya te han cobrado',
        'Cada plazo financiero vive en un rincón distinto — el móvil, el correo, la cabeza',
        'Descubres un vencimiento cuando ya ha pasado, no antes',
      ],
      useCases: [
        'Apuntas cuándo vence una hipoteca a tipo fijo y recibes aviso con margen.',
        'Añades la renovación de los seguros del hogar y del coche.',
        'Ves de un vistazo todos los plazos financieros del próximo mes.',
      ],
      howItWorks: [
        { title: 'Añade un evento', body: 'Vencimiento, renovación o cualquier fecha financiera que te importe.' },
        { title: 'Elige cuándo quieres el aviso', body: 'Con suficiente margen para decidir, no el mismo día.' },
        { title: 'Recibe el recordatorio', body: 'Te avisamos antes de que llegue la fecha.' },
      ],
      benefits: [
        'Ningún vencimiento te pilla por sorpresa',
        'Todos los plazos financieros en un solo calendario',
        'Avisos con el margen que tú decidas',
        'La diferencia real frente a una calculadora de patrimonio a secas',
      ],
      faqs: [
        {
          q: '¿Qué tipo de recordatorios puedo añadir?',
          a: 'Cualquier fecha financiera: vencimientos, renovaciones, pagos puntuales o revisiones que no quieras olvidar.',
        },
        {
          q: '¿Recibiré los avisos por correo?',
          a: 'Previsto, todavía no implementado en esta fase de validación.',
        },
        {
          q: '¿Es esto lo que hace diferente a InverDocs de una calculadora de patrimonio?',
          a: 'Sí — unir patrimonio y calendario en un solo sitio es precisamente lo que queremos probar que vale la pena.',
        },
      ],
      cta: 'Ver cómo funciona el calendario',
      finalCta: 'Pruébalo ahora con datos ficticios',
    },
    inmobiliario: {
      name: 'Inmobiliario',
      tagline: 'Tu piso también es patrimonio, no solo un lugar donde vivir.',
      intro:
        'Si tienes un piso en propiedad o en alquiler, forma parte de tu patrimonio como cualquier otro activo — con su propio valor y sus propias fechas.',
      painPoints: [
        'No sabes cuánto vale realmente tu piso hoy, solo cuando lo compraste',
        'La hipoteca vive separada del resto de tu patrimonio',
        'Si alquilas un piso, llevas el seguimiento en una hoja aparte',
      ],
      useCases: [
        'Añades tu piso en propiedad con su valor estimado actual.',
        'Le vinculas la hipoteca pendiente como deuda asociada.',
        'Si lo alquilas, sigues sus ingresos dentro del mismo patrimonio.',
      ],
      howItWorks: [
        { title: 'Añade el inmueble', body: 'Valor estimado, y si es propiedad o alquiler.' },
        { title: 'Vincúlalo con la deuda', body: 'La hipoteca pendiente se resta automáticamente del valor.' },
        { title: 'Sigue su evolución', body: 'Ves cómo cambia su peso dentro de tu patrimonio total.' },
      ],
      benefits: [
        'Tu piso, integrado con el resto del patrimonio, no aparte',
        'Hipoteca y valor del inmueble juntos, no en dos sitios',
        'Una sola vista si tienes más de un inmueble',
        'Base para decidir si te conviene vender, alquilar o mantener',
      ],
      faqs: [
        {
          q: '¿Cómo se actualiza el valor del inmueble?',
          a: 'Hoy, manualmente. Una actualización automática basada en datos de mercado es un plan futuro, no implementado todavía.',
        },
        {
          q: '¿Puedo añadir más de un inmueble?',
          a: 'Sí, cada inmueble se añade por separado con su propio valor y deuda.',
        },
        {
          q: '¿Sirve si estoy de alquiler, no de propietario?',
          a: 'Sí, puedes llevar el seguimiento de los ingresos por alquiler aunque no tengas ningún inmueble en propiedad.',
        },
      ],
      cta: 'Ver cómo funciona lo inmobiliario',
      finalCta: 'Pruébalo ahora con datos ficticios',
    },
    libertadFinanciera: {
      name: 'Libertad financiera',
      tagline: 'Saber hacia dónde vas, no solo dónde estás ahora.',
      intro:
        'Un objetivo financiero sin una fecha y un número concretos se queda en buena intención. Fíjalo y sigue su progreso real.',
      painPoints: [
        'Tienes una idea vaga de ahorrar más, sin ninguna cifra ni fecha',
        'No sabes si tu ritmo actual te lleva hasta ahí o no',
        'Cada "objetivo" se queda en un propósito de año nuevo que se olvida en febrero',
      ],
      useCases: [
        'Fijas un objetivo de patrimonio neto para una fecha concreta.',
        'Ves el progreso real hacia ese objetivo, actualizado con tu patrimonio.',
        'Ajustas el objetivo si tu situación cambia.',
      ],
      howItWorks: [
        { title: 'Define el objetivo', body: 'Una cifra de patrimonio neto y una fecha para alcanzarla.' },
        { title: 'Sigue el progreso', body: 'Se compara automáticamente con tu patrimonio actual.' },
        { title: 'Ajusta el rumbo', body: 'Si te desvías, lo ves a tiempo para corregirlo.' },
      ],
      benefits: [
        'Un objetivo con cifra y fecha, no una buena intención',
        'Progreso visible, no una sensación difusa',
        'Basado en tu patrimonio real, no en una estimación aparte',
        'Te deja ver si tu ritmo actual es suficiente',
      ],
      faqs: [
        {
          q: '¿Puedo tener más de un objetivo a la vez?',
          a: 'Previsto, todavía no implementado en esta fase de validación.',
        },
        {
          q: '¿Esto es una calculadora de inversiones?',
          a: 'No. No hacemos proyecciones ni recomendaciones de inversión — solo seguimos el progreso hacia la cifra que tú fijes.',
        },
        {
          q: '¿Qué necesito para empezar?',
          a: 'Tener tu patrimonio neto introducido; a partir de ahí, solo hay que fijar la cifra y la fecha.',
        },
      ],
      cta: 'Ver cómo funciona la libertad financiera',
      finalCta: 'Pruébalo ahora con datos ficticios',
    },
    documentos: {
      name: 'Documentos',
      tagline: 'Los papeles importantes, no perdidos entre correos.',
      intro:
        'DNI, escrituras, seguros, nóminas: los documentos que acompañan a tu patrimonio, guardados en tu propio espacio, no en nuestro servidor.',
      painPoints: [
        'La escritura del piso la tienes en un correo de hace tres años, si la encuentras',
        'Cada documento importante vive en un sitio distinto',
        'No sabes si tienes todos los papeles que te podrían pedir',
      ],
      docExamples: ['DNI o NIE', 'Escritura de propiedad', 'Póliza de seguro del hogar', 'Nómina o justificante de ingresos'],
      useCases: [
        'Vinculas la escritura del piso con el propio inmueble en tu patrimonio.',
        'Guardas la póliza del seguro con la fecha de renovación en el calendario.',
        'Tienes el DNI y otros documentos básicos a mano cuando los necesitas.',
      ],
      howItWorks: [
        { title: 'Sube el documento', body: 'Se guarda en tu propio espacio de almacenamiento, no en nuestro servidor.' },
        { title: 'Vincúlalo', body: 'Lo asocias al activo o deuda al que corresponde.' },
        { title: 'Encuéntralo cuando lo necesites', body: 'Un solo sitio, no diez correos ni carpetas distintas.' },
      ],
      benefits: [
        'Los documentos guardados en tu propio Drive, OneDrive o Dropbox',
        'Vinculados al patrimonio, no sueltos',
        'Un solo sitio para encontrarlos, no una búsqueda en el correo',
        'Nunca se guardan en nuestros servidores',
      ],
      faqs: [
        {
          q: '¿Dónde se guardan mis documentos?',
          a: 'Previsto en tu propio Drive, OneDrive o Dropbox — todavía no implementado en esta fase de validación.',
        },
        {
          q: '¿Puede alguien más ver mis documentos?',
          a: 'No, salvo que tú lo decidas explícitamente.',
        },
        {
          q: '¿Qué tipo de documentos puedo guardar?',
          a: 'Cualquier documento relacionado con tu patrimonio: identidad, propiedad, seguros o ingresos, entre otros.',
        },
      ],
      cta: 'Ver cómo funcionan los documentos',
      finalCta: 'Pruébalo ahora con datos ficticios',
    },
    automatizacion: {
      name: 'Automatización',
      tagline: 'Que el sistema recuerde por ti, no al revés.',
      intro:
        'Importar datos de tus bancos y recibir recordatorios automáticos de plazos — para que mantener el patrimonio al día no sea otra tarea pendiente.',
      painPoints: [
        'Actualizar el patrimonio a mano cada mes es una tarea que siempre se aplaza',
        'Los avisos de plazos dependen de si te acuerdas tú mismo',
        'Cada banco o broker tiene su propio formato, difícil de combinar',
      ],
      useCases: [
        'Importas el saldo de tus cuentas en lugar de introducirlo a mano cada vez.',
        'Recibes un recordatorio automático antes de que venza una renovación.',
        'El patrimonio se mantiene actualizado sin tener que pensarlo cada semana.',
      ],
      howItWorks: [
        { title: 'Conecta o importa', body: 'Desde tus bancos y brokers, cuando esté disponible.' },
        { title: 'Define los avisos', body: 'Qué plazos quieres que te recuerden y con cuánto margen.' },
        { title: 'Deja que funcione solo', body: 'El patrimonio y el calendario se mantienen al día por ti.' },
      ],
      benefits: [
        'Menos introducción manual de datos',
        'Recordatorios que no dependen de tu memoria',
        'Patrimonio actualizado sin trabajo semanal',
        'Pensado para crecer con más bancos y brokers',
      ],
      faqs: [
        {
          q: '¿Ya se pueden importar datos automáticamente?',
          a: 'Todavía no. Es uno de los planes previstos para el futuro producto, no disponible en esta fase de validación.',
        },
        {
          q: '¿Con qué bancos funcionará?',
          a: 'Todavía no lo hemos decidido — depende del interés real que validemos con el acceso privado.',
        },
        {
          q: '¿Y si prefiero introducirlo todo a mano?',
          a: 'Perfecto, la introducción manual seguirá siendo siempre una opción.',
        },
      ],
      cta: 'Ver cómo funciona la automatización',
      finalCta: 'Pruébalo ahora con datos ficticios',
    },
  },

  topicLabels: {
    useCases: 'Casos de uso',
    howItWorks: 'Cómo funciona',
    benefits: 'Beneficios',
    faq: 'Preguntas frecuentes',
    documentsPreview: 'Ejemplo de documentos',
  },

  earlyAccess: {
    title: 'Acceso privado',
    intro: 'Apúntate para ser de los primeros en probar InverDocs. Sin coste ni compromiso.',
    emailLabel: 'Correo electrónico',
    consentText: 'Al enviar, aceptas que te contactemos sobre InverDocs. No compartiremos tu correo con terceros.',
    submitLabel: 'Enviar',
    successTitle: '¡Gracias!',
    successBody: 'Hemos registrado tu interés. Te contactaremos cuando abramos el acceso privado.',
    verificationNote: 'Te enviaremos un correo para confirmar tu dirección. No compartiremos tu correo con terceros.',
    errorGeneric: 'No hemos podido enviar el formulario. Inténtalo de nuevo en unos minutos.',
  },

  security: {
    title: 'Seguridad',
    intro: 'Separamos claramente lo que ya es real hoy (esta web) de lo previsto para el futuro producto.',
    currentTitle: 'En esta web, hoy',
    currentItems: [
      'Conexión cifrada (HTTPS) servida por Cloudflare.',
      'El formulario de acceso privado ya guarda tus datos y te envía un correo de verificación real, con enlaces de un solo uso que caducan a las 24 horas.',
      'Cabeceras de seguridad básicas (política de contenido, HSTS) en todo el sitio.',
      'El panel de administración interno ya está protegido con autenticación fuerte (Cloudflare Access) y tokens verificados en cada petición.',
      'No hay cuentas de usuario públicas ni contraseñas en esta fase.',
    ],
    plannedTitle: 'Previsto para el futuro producto (no implementado)',
    plannedItems: [
      'Tus documentos se guardarían en tu propio Drive, OneDrive o Dropbox — no en nuestros servidores.',
      'Protección anti-bot (Turnstile) en modo de producción — hoy solo configurada en modo de pruebas.',
      'Minimización de datos, registros sin información sensible, y política de retención y borrado configurable.',
    ],
    disclaimer: 'No afirmamos ninguna certificación ni auditoría externa — todavía no se ha realizado ninguna.',
  },

  about: {
    title: 'Sobre InverDocs',
    body: 'InverDocs nace en Catalunya para resolver un problema muy concreto: tu patrimonio vive repartido en diez sitios distintos, y los plazos que lo acompañan (vencimientos, renovaciones) en ninguno. Queremos unirlo en un solo lugar, gratuito para uso personal. Estamos en fase de validación: antes de construir el producto completo, queremos confirmar con vosotros que merece la pena hacerlo. Todavía no somos un equipo amplio ni tenemos un historial — eso es, deliberadamente, el principio.',
  },


  contact: {
    title: 'Contacto',
    intro: 'Escríbenos directamente; somos una empresa pequeña en fase de validación, así que respondemos nosotros mismos.',
    emailLabel: 'Correo',
    note: 'Todavía no tenemos un equipo de soporte amplio ni un horario garantizado de respuesta — te escribiremos en cuanto podamos.',
  },


  demo: {
    title: 'Demo interactiva',
    intro: 'Mira cómo se vería tu patrimonio y tu calendario financiero, con datos ficticios.',
    fictitiousBadge: 'Datos ficticios',
    netWorthLabel: 'Patrimonio neto (ficticio)',
    netWorthValue: '184.300 €',
    netWorthCaption: 'Suma de activos (piso, cuentas, inversiones) menos deudas (hipoteca pendiente).',
    calendarTitle: 'Próximos plazos (ficticios)',
    events: [
      { label: 'Renovación del seguro del hogar', when: 'En 12 días' },
      { label: 'Revisión del tipo de interés de la hipoteca', when: 'En 1 mes' },
      { label: 'Vencimiento de un depósito a plazo', when: 'En 2 meses' },
    ],
    disclaimer:
      'Esta demo es totalmente estática: no se registra ningún dato real ni representa el patrimonio de una persona real.',
  },

  playground: {
    fictitiousBadge: 'Documento ficticio — sin validez',
    create: {
      title: 'Crea un expediente de prueba',
      intro:
        'Este expediente es real en la base de datos de pruebas, pero ningún documento lo es: todo son archivos ficticios. Obtendrás dos enlaces: uno para ti y otro para el cliente.',
      templateLabel: 'Tipo de trámite',
      titleLabel: 'Nombre del expediente',
      titlePlaceholder: 'Ej. Piso en el Eixample, 3º 2ª',
      submitButton: 'Crea el expediente',
      submitting: 'Creando...',
      disclaimer: 'No se pide ningún dato real ni ningún documento real. No hace falta registro.',
      errorGeneric: 'No se ha podido crear el expediente. Inténtalo de nuevo.',
      previewLabel: 'Documentos que se pedirán al cliente:',
      customizeButton: 'Personaliza los documentos',
      useTemplateButton: 'Volver a la plantilla',
      customDocLabelPlaceholder: 'Ej. Última nómina',
      customQuantityLabel: 'Cantidad',
      addDocumentButton: 'Añade un documento',
      removeDocumentLabel: 'Elimina',
      customEmptyError: 'Añade al menos un documento.',
    },
    templates: {
      rental: {
        label: 'Alquiler',
        defaultTitle: 'Alquiler — Piso en el Eixample',
        documents: ['DNI o NIE del inquilino', 'Justificante de ingresos', 'Vida laboral', 'Aval bancario o fiador'],
      },
      sale: {
        label: 'Compraventa',
        defaultTitle: 'Compraventa — Piso en el centro',
        documents: ['DNI o NIE del vendedor', 'Nota simple registral', 'Certificado energético', 'Último recibo del IBI'],
      },
      mortgage: {
        label: 'Intermediación hipotecaria',
        defaultTitle: 'Hipoteca — Cliente nuevo',
        documents: ['DNI o NIE', 'Últimas 3 nóminas', 'Vida laboral', 'Extracto bancario de los últimos 3 meses'],
      },
      management: {
        label: 'Gestoría',
        defaultTitle: 'Gestoría — Trámite nuevo',
        documents: ['DNI o NIE', 'Escritura de la propiedad', 'Último recibo del IBI', 'Certificado de empadronamiento'],
      },
    },
    created: {
      title: 'Expediente creado',
      intro: 'Guarda estos dos enlaces: no se pueden volver a mostrar.',
      ownerLinkLabel: 'Tu enlace (panel de gestión)',
      clientLinkLabel: 'Enlace para el cliente',
      copyButton: 'Copia',
      copiedLabel: 'Copiado',
      openOwnerButton: 'Abre el panel',
    },
    manage: {
      title: 'Panel de gestión',
      clientLinkLabel: 'Enlace para el cliente',
      refreshButton: 'Actualiza',
      deleteButton: 'Elimina el expediente',
      deleteConfirm: '¿Quieres eliminar este expediente de prueba? No se puede deshacer.',
      statusPending: 'Pendiente',
      statusReceived: 'Recibido',
      statusApproved: 'Aprobado',
      statusRejected: 'Rechazado',
      approveButton: 'Aprueba',
      rejectButton: 'Rechaza',
      rejectionReasonLabel: 'Motivo del rechazo',
      rejectionReasonPlaceholder: 'Ej. Documento ilegible',
      noDocumentsYet: 'El cliente todavía no ha adjuntado ningún documento.',
      errorNotFound: 'Este expediente no existe o el enlace no es correcto.',
      errorExpired: 'Este expediente de prueba ha caducado.',
    },
    client: {
      title: 'Documentos solicitados',
      intro: 'Adjunta cada documento ficticio para simular el envío. No se sube ningún archivo real.',
      attachButton: 'Adjunta (ficticio)',
      attaching: 'Adjuntando...',
      statusPending: 'Pendiente',
      statusReceived: 'Enviado',
      statusApproved: 'Aprobado',
      statusRejected: 'Rechazado — vuelve a enviarlo',
      rejectionReasonPrefix: 'Motivo: ',
      errorNotFound: 'Este enlace no existe o no es correcto.',
      errorExpired: 'Este enlace ha caducado.',
    },
  },

  auth: {
    fields: {
      email: 'Correo electrónico',
      password: 'Contraseña',
      newPassword: 'Contraseña nueva',
      mfaCode: 'Código de verificación (6 cifras)',
    },
    login: {
      title: 'Inicia sesión',
      intro: 'Accede a tu cuenta privada de InverDocs.',
      submit: 'Entrar',
      googleButton: 'Continuar con Google',
      forgotLink: '¿Has olvidado la contraseña?',
      registerPrompt: '¿Todavía no tienes cuenta?',
      registerLink: 'Pide acceso',
      errorInvalidCredentials: 'Correo o contraseña incorrectos.',
      errorMfaRequired: 'Introduce el código de verificación de tu app de autenticación.',
      errorMfaInvalid: 'Código de verificación incorrecto.',
      errorEmailNotVerified: 'Todavía no has confirmado tu correo. Revisa tu bandeja de entrada.',
      errorRateLimited: 'Demasiados intentos. Vuelve a intentarlo en unos minutos.',
      errorGeneric: 'No se ha podido iniciar sesión. Vuelve a intentarlo.',
    },
    register: {
      title: 'Pide acceso',
      intro: 'InverDocs es gratuito y de acceso privado mientras validamos el producto. Si tu correo está en la lista de acceso, puedes crear la cuenta aquí.',
      submit: 'Crear cuenta',
      googleButton: 'Continuar con Google',
      loginPrompt: '¿Ya tienes cuenta?',
      loginLink: 'Inicia sesión',
      privacyNote: 'Al crear la cuenta aceptas el tratamiento de tus datos descrito en la política de privacidad.',
      success: 'Cuenta creada. Revisa tu correo para confirmarla antes de iniciar sesión.',
      errorNotAllowlisted: 'Este correo todavía no tiene acceso privado. Si quieres participar en la validación, escríbenos desde la página de contacto.',
      errorRateLimited: 'Demasiados intentos. Vuelve a intentarlo en unos minutos.',
      errorGeneric: 'No se ha podido crear la cuenta. Vuelve a intentarlo.',
    },
    forgotPassword: {
      title: 'Recupera la contraseña',
      intro: 'Introduce tu correo y te enviaremos un enlace para restablecer la contraseña.',
      submit: 'Enviar enlace',
      sent: 'Si el correo existe, recibirás un enlace para restablecer la contraseña en pocos minutos.',
      backToLogin: 'Volver al inicio de sesión',
    },
    resetPassword: {
      title: 'Restablece la contraseña',
      intro: 'Elige una contraseña nueva para tu cuenta.',
      submit: 'Restablecer contraseña',
      success: 'Contraseña actualizada. Ya puedes iniciar sesión con la contraseña nueva.',
      invalid: 'Este enlace ya no es válido o ha caducado. Pide otro.',
      backToLogin: 'Volver al inicio de sesión',
    },
    verifyAccount: {
      title: 'Confirma tu cuenta',
      intro: 'Pulsa el botón para confirmar tu correo y activar la cuenta.',
      confirmButton: 'Confirmar cuenta',
      successTitle: 'Cuenta confirmada',
      successBody: 'Ya puedes iniciar sesión con tu correo y contraseña.',
      errorTitle: 'Enlace no válido',
      errorBody: 'Este enlace ya no es válido o ha caducado. Puedes pedir otro a continuación.',
      resendLabel: 'Tu correo',
      resendButton: 'Reenviar confirmación',
      resendSent: 'Si el correo existe y todavía no está confirmado, recibirás un enlace nuevo en pocos minutos.',
    },
    app: {
      welcomeTitle: 'Bienvenido a InverDocs',
      placeholderBody: 'Esta es el área privada. El patrimonio, el calendario y los documentos llegarán en las próximas fases — de momento solo puedes gestionar tu sesión y la verificación en dos pasos.',
      logout: 'Cerrar sesión',
      securityLink: 'Seguridad de la cuenta',
      mfaRequiredBanner: 'Como propietario de la cuenta, debes activar la verificación en dos pasos para continuar.',
    },
    mfa: {
      setupTitle: 'Verificación en dos pasos',
      setupIntro: 'Escanea este código con tu app de autenticación (Google Authenticator, 1Password, etc.) o introduce el secreto manualmente.',
      secretLabel: 'Secreto (entrada manual)',
      scanHint: 'Una vez añadido, introduce el código de 6 cifras que muestra la app para activarlo.',
      codeLabel: 'Código de 6 cifras',
      enableButton: 'Activar verificación en dos pasos',
      enabledNotice: 'La verificación en dos pasos está activa en esta cuenta.',
      requiredForOwner: 'Como propietario de la cuenta, no se puede desactivar.',
      disableTitle: 'Desactivar verificación en dos pasos',
      disableIntro: 'Confirma tu contraseña para desactivarla.',
      disablePasswordLabel: 'Contraseña actual',
      disableButton: 'Desactivar',
      errorInvalidCode: 'Código incorrecto. Vuelve a intentarlo.',
      errorInvalidPassword: 'Contraseña incorrecta.',
    },
  },

  wealth: {
    nav: { dashboard: 'Resumen', assets: 'Activos', liabilities: 'Pasivos', movements: 'Movimientos' },
    common: {
      privacyShow: 'Mostrar importes',
      privacyHide: 'Ocultar importes',
      hiddenValue: '••••••',
      save: 'Guardar',
      cancel: 'Cancelar',
      add: 'Añadir',
      archive: 'Archivar',
      errorGeneric: 'No se ha podido completar la acción. Inténtalo de nuevo.',
      errorInvalidAmount: 'Introduce un importe válido.',
      today: 'hoy',
    },
    dashboard: {
      title: 'Tu patrimonio',
      netWorthLabel: 'Patrimonio neto',
      totalAssetsLabel: 'Total activos',
      totalLiabilitiesLabel: 'Total pasivos',
      debtRatioLabel: 'Endeudamiento',
      emptyState: 'Todavía no has añadido ningún activo ni pasivo.',
      assetsBreakdownTitle: 'Distribución de los activos',
      liabilitiesBreakdownTitle: 'Distribución de los pasivos',
      manageAssetsLink: 'Gestionar activos',
      manageLiabilitiesLink: 'Gestionar pasivos',
      manageMovementsLink: 'Gestionar movimientos',
    },
    assetTypes: {
      inmueble: 'Inmueble',
      cuenta: 'Cuenta bancaria',
      efectivo: 'Efectivo',
      fondo: 'Fondo de inversión',
      etf: 'ETF',
      acciones: 'Acciones',
      cripto: 'Criptomonedas',
      deposito: 'Depósito',
      pension: 'Plan de pensiones',
      participacion_empresarial: 'Participación empresarial',
      otro: 'Otro',
    },
    liabilityTypes: { hipoteca: 'Hipoteca', prestamo: 'Préstamo', otro: 'Otro' },
    assets: {
      title: 'Activos',
      intro: 'Añade cada activo que quieras seguir y actualiza su valor cuando haga falta.',
      addButton: 'Añadir activo',
      nameLabel: 'Nombre',
      typeLabel: 'Tipo',
      ownershipLabel: 'Titularidad (%)',
      valueLabel: 'Valor (€)',
      currentValueLabel: 'Valor actual',
      emptyState: 'Todavía no tienes ningún activo registrado.',
      archiveConfirm: '¿Quieres archivar este activo? Dejará de contar en el patrimonio, pero el histórico se conserva.',
      updateValueButton: 'Actualizar valor',
      valueDateLabel: 'Fecha del valor',
    },
    liabilities: {
      title: 'Pasivos',
      intro: 'Añade cada deuda que quieras seguir y actualiza su saldo pendiente cuando haga falta.',
      addButton: 'Añadir pasivo',
      nameLabel: 'Nombre',
      typeLabel: 'Tipo',
      ownershipLabel: 'Titularidad (%)',
      valueLabel: 'Saldo pendiente (€)',
      currentValueLabel: 'Saldo actual',
      emptyState: 'Todavía no tienes ningún pasivo registrado.',
      archiveConfirm: '¿Quieres archivar este pasivo? Dejará de contar en el patrimonio, pero el histórico se conserva.',
      updateValueButton: 'Actualizar saldo',
      valueDateLabel: 'Fecha del saldo',
    },
    movements: {
      title: 'Movimientos',
      intro: 'Registra ingresos, gastos, transferencias y aportaciones. Las transferencias y aportaciones no cuentan como ingreso ni gasto.',
      addButton: 'Añadir movimiento',
      typeLabel: 'Tipo',
      amountLabel: 'Importe (€)',
      dateLabel: 'Fecha',
      assetLabel: 'Activo relacionado',
      assetNone: 'Ninguno',
      categoryLabel: 'Categoría',
      noteLabel: 'Nota',
      principalLabel: 'Amortización (€)',
      interestLabel: 'Intereses (€)',
      emptyState: 'Todavía no has registrado ningún movimiento.',
      errorMortgageSplit: 'La amortización y los intereses deben sumar el importe total.',
    },
    movementTypes: {
      income: 'Ingreso',
      expense: 'Gasto',
      transfer: 'Transferencia propia',
      contribution: 'Aportación',
      withdrawal: 'Retirada',
      mortgage_payment: 'Cuota de hipoteca',
    },
  },

  legalDraftNotice:
    'Esta página es un borrador: todavía falta confirmar la identidad legal del responsable del tratamiento (nombre o razón social, NIF y domicilio). Se actualizará antes del lanzamiento real.',

  legalNotice: {
    title: 'Aviso legal',
    updated: 'Última actualización: 4 de diciembre de 2026',
    sections: [
      {
        heading: 'Identificación del titular',
        body: 'Titular pendiente de confirmar (nombre o razón social, NIF y domicilio). Mientras esta información no esté confirmada, este sitio web se encuentra en fase de prelanzamiento y validación, y no debe considerarse un servicio comercial plenamente operativo. Puedes contactarnos en hola@inverdocs.com.',
      },
      {
        heading: 'Objeto',
        body: 'Este sitio web (inverdocs.com) presenta InverDocs, un proyecto en fase de validación: una plataforma personal y gratuita de gestión de patrimonio y calendario financiero. Todavía no ofrece el producto completo descrito: es una página de presentación y un formulario de acceso privado para recoger interés real de personas interesadas.',
      },
      {
        heading: 'Condiciones de uso',
        body: 'El uso de este sitio web implica la aceptación de estas condiciones. Te comprometes a hacer un uso lícito del mismo, sin perjudicar los derechos de terceros ni el funcionamiento del sitio. No se permite introducir datos de terceros sin su consentimiento, ni utilizar el formulario de acceso privado con finalidades distintas de las previstas.',
      },
      {
        heading: 'Propiedad intelectual',
        body: 'Los contenidos de este sitio (textos, diseño, marca y logotipo InverDocs) son propiedad de su creador y no pueden reproducirse, distribuirse ni modificarse sin autorización, salvo cuando la ley lo permita expresamente.',
      },
      {
        heading: 'Responsabilidad',
        body: 'Se usan datos y documentos ficticios en la demo interactiva: no se sube, guarda ni envía ningún archivo real. Los precios mostrados son provisionales, orientativos y no contratables mientras el producto esté en fase de validación. No se garantiza la disponibilidad continua del sitio ni la ausencia total de errores.',
      },
      {
        heading: 'Legislación aplicable',
        body: 'Estas condiciones se rigen por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales que correspondan según la normativa aplicable.',
      },
    ],
  },

  privacyPolicy: {
    title: 'Política de privacidad',
    updated: 'Última actualización: 4 de diciembre de 2026',
    sections: [
      {
        heading: 'Responsable del tratamiento',
        body: 'Responsable pendiente de confirmar (nombre o razón social, NIF y domicilio). Mientras esta información no esté confirmada, puedes dirigir cualquier consulta sobre privacidad a hola@inverdocs.com.',
      },
      {
        heading: 'Qué datos tratamos',
        body: 'Cuando te apuntas al acceso privado, tratamos: tu correo electrónico y el idioma. También registramos datos técnicos de atribución (fuente, campaña, página de entrada) si llegas desde un enlace con parámetros de seguimiento, y tu dirección IP de forma temporal para prevenir abuso del formulario (límite de peticiones y verificación anti-robots).',
      },
      {
        heading: 'Finalidad y base jurídica',
        body: 'Tratamos estos datos para gestionar la lista de acceso privado, contactarte sobre el proyecto y, si lo indicas expresamente, para valorarte como candidato a una entrevista o piloto. La base jurídica es tu consentimiento explícito al marcar la casilla correspondiente del formulario.',
      },
      {
        heading: 'Conservación',
        body: 'Conservamos tus datos mientras puedan ser útiles para contactarte sobre el acceso privado, o hasta que solicites su supresión. Puedes pedir en cualquier momento que eliminemos tus datos escribiendo a hola@inverdocs.com; la solicitud se gestiona manualmente desde nuestro panel interno.',
      },
      {
        heading: 'A quién cedemos los datos',
        body: 'No vendemos ni cedemos tus datos a terceros con fines comerciales. Usamos proveedores técnicos que tienen acceso a ellos como encargados del tratamiento, únicamente para prestar el servicio: Cloudflare (alojamiento, base de datos y protección anti-robots Turnstile) y Resend (envío de los correos de verificación).',
      },
      {
        heading: 'Transferencias internacionales',
        body: 'Algunos de los proveedores anteriores pueden procesar datos en servidores fuera del Espacio Económico Europeo, amparados en los mecanismos de transferencia internacional vigentes (como las cláusulas contractuales tipo de la Comisión Europea).',
      },
      {
        heading: 'Tus derechos',
        body: 'Puedes ejercer en cualquier momento tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a hola@inverdocs.com. También tienes derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (aepd.es) si consideras que no hemos tratado tus datos correctamente.',
      },
      {
        heading: 'Seguridad',
        body: 'Los enlaces de verificación de correo son de un solo uso, caducan a las 24 horas y se generan con un algoritmo criptográficamente seguro. El acceso a nuestro panel interno está protegido con autenticación de doble paso (Cloudflare Access) y solo lo usa el equipo del proyecto.',
      },
      {
        heading: 'Menores de edad',
        body: 'Este sitio web no está dirigido a menores de 16 años. Si eres menor de esta edad, por favor no nos envíes tus datos.',
      },
      {
        heading: 'Cambios en esta política',
        body: 'Podemos actualizar esta política a medida que el proyecto avance; la fecha de la última actualización aparece arriba de esta página.',
      },
    ],
  },

  notFound: {
    title: 'Página no encontrada',
    body: 'Esta página no existe o se ha movido.',
    cta: 'Volver al inicio',
  },

  verify: {
    title: 'Confirma tu correo',
    intro: 'Para terminar de registrarte en el acceso privado, confirma que este correo es tuyo.',
    confirmButton: 'Confirmar correo',
    successTitle: 'Correo confirmado',
    successBody: 'Gracias, tu correo ya está verificado.',
    errorTitle: 'Enlace no válido o caducado',
    errorBody: 'Este enlace ya no es válido. Puedes pedir uno nuevo con tu correo.',
    resendLabel: 'Tu correo',
    resendButton: 'Reenviar enlace de confirmación',
    resendSent: 'Si el correo existe en nuestro sistema, te hemos enviado un nuevo enlace.',
  },
} satisfies Dictionary;
