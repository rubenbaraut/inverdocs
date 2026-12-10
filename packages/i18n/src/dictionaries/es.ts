import type { Dictionary } from '../types';

export default {
  languageSwitchLabel: 'Idioma',
  suggestionTemplate: 'Parece que prefieres {lang}. ¿Quieres ver esta página en {lang}?',
  suggestionAccept: 'Cambiar',
  suggestionDismiss: 'No, gracias',

  nav: {
    solutions: 'Soluciones',
    features: 'Funcionalidades',
    pricing: 'Precios',
    demo: 'Demo',
    earlyAccess: 'Acceso anticipado',
    menuLabel: 'Abre el menú',
  },

  footerNav: {
    howItWorks: 'Cómo funciona',
    integrations: 'Integraciones',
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
    tagline: 'Menos papeleo. Más negocio.',
    heroSubtitle:
      'Un enlace revocable para que tus clientes suban documentos — tú dejas de perseguirlos por correo y WhatsApp.',
    ctaPrimary: 'Acceso anticipado',
    ctaSecondary: 'Cómo funciona',
    problemTitle: 'El problema no es el cliente. Es cómo le pides los documentos.',
    problemBody:
      'Correos sueltos, WhatsApps perdidos, carpetas que no cuadran. Cada expediente acaba siendo una caza de documentos que no debería hacer falta.',
    stepsTitle: 'Cómo funciona',
    steps: [
      { title: 'Crea el expediente', body: 'Eliges la plantilla de tu sector y los documentos que necesitas.' },
      { title: 'Envía el enlace', body: 'Tu cliente recibe un enlace único, sin necesidad de crear ninguna cuenta.' },
      {
        title: 'Haz seguimiento',
        body: 'Ves qué falta, envías recordatorios y recibes aviso cuando el expediente está completo.',
      },
    ],
    demoTitle: 'Demo interactiva',
    demoBody: 'Prueba el flujo completo con un expediente ficticio, sin subir ningún archivo real.',
    demoCta: 'Prueba la demo',
    sectorsTitle: 'Pensado para tu sector',
    sectorsBody:
      'Cada sector tiene sus propios documentos, plazos y quebraderos de cabeza. InverDocs se adapta al tuyo, no al revés.',
    sectorsCta: 'Ver todos los sectores',
    sectorsOtherTitle: '¿Tienes un caso diferente?',
    sectorsOtherBody: 'Escríbenos directamente — te contamos si encaja.',
    benefitsTitle: 'Por qué InverDocs',
    benefits: [
      {
        title: 'Un enlace, no diez correos',
        body: 'Un solo enlace revocable sustituye la cadena interminable de correos y mensajes.',
      },
      {
        title: 'Seguimiento automático',
        body: 'Ves en todo momento qué falta y quién debe completarlo, sin tener que preguntarlo tú.',
      },
      {
        title: 'Tu propio almacenamiento',
        body: 'Los documentos se guardan en tu propio Drive, OneDrive o Dropbox — no en nuestros servidores.',
      },
      {
        title: 'Complementa lo que ya usas',
        body: 'No es un CRM ni un ERP nuevo: funciona junto a lo que ya tienes.',
      },
    ],
    integrationsTitle: 'Almacenamiento e integraciones previstas',
    integrationsBody: 'Se prevé conectar con Google Drive, OneDrive y Dropbox.',
    integrationsNote: 'Prelanzamiento — todavía no implementado.',
    languagesTitle: 'En tu idioma',
    languagesBody: 'Disponible en catalán, castellano, inglés, francés, alemán, italiano y portugués.',
    pricingTeaserTitle: 'Precios orientativos',
    pricingTeaserBody: 'Precios provisionales en EUR al mes + IVA, mientras validamos el producto con vosotros.',
    pricingTeaserCta: 'Ver precios',
    faqTitle: 'Preguntas frecuentes',
    faq: [
      {
        q: '¿Ya es un producto disponible?',
        a: 'No. Estamos en fase de validación prelanzamiento; el acceso anticipado te permite ser de los primeros cuando abramos.',
      },
      {
        q: '¿Dónde se guardan mis documentos?',
        a: 'Previsto en tu propio Drive, OneDrive o Dropbox — todavía no implementado.',
      },
      { q: '¿Apuntarme supone algún compromiso?', a: 'No. El acceso anticipado no tiene coste ni compromiso.' },
    ],
    finalCtaTitle: '¿Quieres ser de los primeros?',
    finalCtaBody: 'Apúntate al acceso anticipado — sin coste ni compromiso.',
    finalCtaButton: 'Acceso anticipado',
  },

  solutions: {
    title: 'Soluciones por sector',
    intro: 'Cada profesión tiene sus propios documentos y plazos. Elige tu sector.',
  },

  sectors: {
    realEstate: {
      name: 'Inmobiliarias',
      tagline: 'Dedica más tiempo a cerrar operaciones, no a perseguir documentos.',
      intro:
        'El alquiler y la compraventa implican documentación dispersa, y candidatos y propietarios distintos en cada operación.',
      painPoints: [
        'Documentación dispersa entre correo y WhatsApp',
        'Candidatos y propietarios con requisitos distintos',
        'Seguimiento manual de expedientes abiertos',
      ],
      cta: 'Ver cómo funciona para inmobiliarias',
      valueProp: 'InverDocs no es un sitio donde guardar documentos: es quien te ahorra perseguirlos por correo y WhatsApp.',
      useCases: [
        'Alquiler: pide DNI, nóminas y contrato de trabajo al candidato con un solo enlace.',
        'Compraventa: reclama escritura, cédula de habitabilidad y certificado energético sin perseguir al propietario por correo.',
        'Renovación de contrato: vuelve a pedir solo los documentos caducados, sin rehacer todo el expediente.',
      ],
      docExamples: [
        'DNI o NIE del candidato',
        'Últimas 3 nóminas',
        'Contrato de trabajo vigente',
        'Justificante de domiciliación bancaria',
      ],
      howItWorks: [
        { title: 'Elige la plantilla', body: 'Selecciona alquiler o compraventa y la lista de documentos se genera sola.' },
        { title: 'Envía el enlace', body: 'El cliente sube los documentos con un enlace único, sin cuenta ni contraseña.' },
        { title: 'Sigue el expediente', body: 'Ves al instante qué ha llegado y qué falta todavía.' },
      ],
      comparisonTraditional: [
        'Pedir documentos uno a uno por correo o WhatsApp',
        'Perder el hilo de quién ha enviado qué',
        'Llamar para recordar los documentos pendientes',
        'Rehacer todo el expediente si se pierde algún archivo',
      ],
      comparisonInverdocs: [
        'Un solo enlace con toda la lista de documentos',
        'Estado de cada documento a la vista, en tiempo real',
        'Recordatorios sin tener que llamar',
        'Expediente siempre accesible, sin rehacerlo',
      ],
      benefits: [
        'Menos tiempo administrativo por operación',
        'Candidatos y propietarios que saben exactamente qué les falta',
        'Historial del expediente siempre a mano',
        'Menos documentos perdidos entre conversaciones',
      ],
      pricingNote:
        'Todavía estamos en acceso anticipado: los precios definitivos se confirmarán antes del lanzamiento. Apúntate para asegurarte las condiciones iniciales.',
      faqs: [
        { q: '¿Mis clientes necesitan crear una cuenta?', a: 'No. Reciben un enlace y suben los documentos directamente, sin registro.' },
        {
          q: '¿Puedo usar mi propia lista de documentos?',
          a: 'Sí, puedes personalizar la lista para cada expediente, con la cantidad que necesites de cada documento.',
        },
        {
          q: '¿Qué pasa con los documentos una vez recibidos?',
          a: 'Se pueden ver desde el expediente; esta demo todavía no incluye almacenamiento a largo plazo ni integraciones con tu CRM.',
        },
        {
          q: '¿Cuándo estará disponible para todos?',
          a: 'Ahora puedes probarlo con datos ficticios desde esta página; el acceso anticipado te da prioridad cuando abramos el producto completo.',
        },
      ],
      finalCta: 'Pruébalo ahora con un expediente de alquiler ficticio',
    },
    mortgage: {
      name: 'Intermediarios hipotecarios',
      tagline: 'Menos documentos pendientes. Más hipotecas tramitadas.',
      intro:
        'Los expedientes hipotecarios dependen de documentación laboral, fiscal y bancaria que a menudo llega incompleta.',
      painPoints: [
        'Expedientes incompletos que bloquean la tramitación',
        'Documentación laboral, fiscal y bancaria dispersa',
        'Recordatorios manuales al cliente',
      ],
      cta: 'Ver cómo funciona para intermediarios hipotecarios',
      valueProp:
        'InverDocs no es un gestor documental: es quien te ahorra perseguir nóminas, extractos e impuestos para cerrar el expediente.',
      useCases: [
        'Hipoteca para asalariado: pide nóminas, contrato y vida laboral en un solo envío.',
        'Hipoteca para autónomo: reclama declaraciones trimestrales y renta sin ir cliente por cliente.',
        'Doble titular: cada titular recibe su propio enlace y sube solo sus documentos.',
      ],
      docExamples: [
        'Últimas 3 nóminas',
        'Declaración de la renta',
        'Vida laboral',
        'Extractos bancarios de los últimos 3 meses',
      ],
      howItWorks: [
        { title: 'Elige la plantilla de hipoteca', body: 'La lista de documentos necesarios se genera automáticamente.' },
        { title: 'Envía el enlace al cliente', body: 'Cada titular sube sus documentos sin cuenta ni contraseña.' },
        { title: 'Haz seguimiento del expediente', body: 'Sabes al instante qué documentos faltan para cerrar el dosier.' },
      ],
      comparisonTraditional: [
        'Perseguir nóminas y extractos por correo o teléfono',
        'Repetir la petición cuando un documento caduca',
        'No saber si el cliente ya lo ha enviado todo',
        'Dosieres incompletos que retrasan al banco',
      ],
      comparisonInverdocs: [
        'Lista de documentos clara desde el primer día',
        'Estado de cada documento, titular por titular',
        'Avisos sin tener que llamar',
        'Dosier completo antes de enviarlo al banco',
      ],
      benefits: [
        'Menos tiempo buscando documentos antes de enviar el dosier',
        'Clientes que saben exactamente qué les falta',
        'Menos idas y venidas por correo',
        'Expedientes más rápidos de cerrar',
      ],
      pricingNote:
        'Precios todavía pendientes de confirmación durante el acceso anticipado. Apúntate para asegurar las condiciones iniciales.',
      faqs: [
        {
          q: '¿Puedo gestionar varios titulares en el mismo expediente?',
          a: 'Sí, cada titular puede recibir su propio enlace para subir solo los documentos que le corresponden.',
        },
        {
          q: '¿Los documentos se validan automáticamente?',
          a: 'Esta demo muestra el estado de recibido o pendiente; la validación de contenido no forma parte de la demo actual.',
        },
        {
          q: '¿Se conecta con el banco o la entidad?',
          a: 'No, ahora mismo no hay ninguna integración bancaria activa; es una demostración del flujo de recogida de documentos.',
        },
        {
          q: '¿Cuándo podré usarlo con clientes reales?',
          a: 'Todavía estamos validando el producto. Pruébalo con datos ficticios y apúntate al acceso anticipado para ser de los primeros.',
        },
      ],
      finalCta: 'Pruébalo ahora con un expediente de hipoteca ficticio',
    },
    property: {
      name: 'Administradores de fincas',
      tagline: 'Gestiona comunidades, no correos pendientes.',
      intro: 'Cada comunidad implica titularidades, proveedores y seguros que hay que mantener al día.',
      painPoints: [
        'Titularidades y proveedores dispersos',
        'Seguros y documentación que requieren revisión',
        'Comunicación repetitiva con cada propietario',
      ],
      cta: 'Ver cómo funciona para administradores de fincas',
      valueProp:
        'InverDocs no es un archivo de comunidades: es quien te ahorra perseguir a cada propietario por correo para conseguir lo que falta.',
      useCases: [
        'Nueva comunidad: pide escritura, IBI y datos de contacto a cada propietario con un solo enlace.',
        'Renovación de seguro: reclama pólizas y recibos actualizados sin llamar comunidad por comunidad.',
        'Cambio de proveedor: pide presupuestos y documentación del nuevo proveedor en un solo expediente.',
      ],
      docExamples: [
        'Escritura de la propiedad',
        'Último recibo del IBI',
        'Certificado de empadronamiento',
        'Póliza de seguro de la comunidad',
      ],
      howItWorks: [
        { title: 'Elige la plantilla de gestoría', body: 'La lista de documentos necesarios se genera automáticamente.' },
        { title: 'Envía el enlace a cada propietario', body: 'Cada propietario sube sus documentos sin cuenta ni contraseña.' },
        { title: 'Sigue todas las comunidades', body: 'Ves de un vistazo qué propietarios todavía no han enviado nada.' },
      ],
      comparisonTraditional: [
        'Llamar o escribir comunidad por comunidad para pedir documentos',
        'Papeles y correos repartidos entre varias personas',
        'No saber quién ha enviado el seguro renovado',
        'Repetir la misma petición cada año',
      ],
      comparisonInverdocs: [
        'Un enlace por propietario, sin llamadas',
        'Documentación de cada comunidad centralizada',
        'Estado de cada propietario a la vista',
        'Misma plantilla reutilizable año tras año',
      ],
      benefits: [
        'Menos llamadas para pedir papeles',
        'Propietarios que saben exactamente qué deben enviar',
        'Documentación de cada comunidad siempre localizable',
        'Menos tiempo perdido entre comunidades distintas',
      ],
      pricingNote:
        'Todavía estamos en acceso anticipado: los precios definitivos se confirmarán antes del lanzamiento. Apúntate para asegurarte las condiciones iniciales.',
      faqs: [
        {
          q: '¿Puedo gestionar varias comunidades a la vez?',
          a: 'Sí, cada comunidad es un expediente independiente con su propio enlace por propietario.',
        },
        { q: '¿Los propietarios necesitan crear una cuenta?', a: 'No. Reciben un enlace y suben los documentos directamente, sin registro.' },
        {
          q: '¿Puedo reutilizar la misma lista de documentos?',
          a: 'Sí, puedes personalizarla una vez y usarla como plantilla para próximas comunidades.',
        },
        {
          q: '¿Cuándo estará disponible para todos?',
          a: 'Ahora puedes probarlo con datos ficticios desde esta página; el acceso anticipado te da prioridad cuando abramos el producto completo.',
        },
      ],
      finalCta: 'Pruébalo ahora con un expediente de comunidad ficticio',
    },
    accounting: {
      name: 'Gestorías y asesorías',
      tagline: 'Tus clientes, al día. Tus documentos, también.',
      intro: 'Facturas, cierres y documentación laboral y fiscal llegan de cada cliente en momentos distintos.',
      painPoints: [
        'Facturas y documentación dispersa por cliente',
        'Cierres que dependen de documentos pendientes',
        'Documentación laboral y fiscal recurrente',
      ],
      cta: 'Ver cómo funciona para gestorías',
      valueProp: 'InverDocs no es un gestor documental: es quien te ahorra perseguir facturas y documentación laboral cliente por cliente.',
      useCases: [
        'Cierre trimestral: pide facturas y documentación fiscal a cada cliente con un solo enlace.',
        'Nóminas del mes: reclama los justificantes que faltan sin llamar uno por uno.',
        'Alta de un cliente nuevo: recoge toda la documentación inicial en un solo expediente.',
      ],
      docExamples: ['DNI o NIE', 'Últimas facturas emitidas y recibidas', 'Último recibo del IBI', 'Certificado de empadronamiento'],
      howItWorks: [
        { title: 'Elige la plantilla de gestoría', body: 'La lista de documentos necesarios se genera automáticamente.' },
        { title: 'Envía el enlace al cliente', body: 'Cada cliente sube sus documentos sin cuenta ni contraseña.' },
        { title: 'Sigue a todos los clientes', body: 'Ves de un vistazo quién todavía no ha enviado nada antes del cierre.' },
      ],
      comparisonTraditional: [
        'Perseguir facturas por correo cliente a cliente',
        'Cierres retrasados por documentos pendientes',
        'No saber quién ha enviado la documentación del mes',
        'Repetir la misma petición cada cierre',
      ],
      comparisonInverdocs: [
        'Un enlace por cliente, sin perseguirlo',
        'Documentación de cada cliente centralizada',
        'Estado de cada cliente a la vista antes del cierre',
        'Misma plantilla reutilizable cada mes',
      ],
      benefits: [
        'Menos tiempo persiguiendo documentos cada cierre',
        'Clientes que saben exactamente qué deben enviar',
        'Documentación de cada cliente siempre localizable',
        'Cierres más puntuales',
      ],
      pricingNote:
        'Todavía estamos en acceso anticipado: los precios definitivos se confirmarán antes del lanzamiento. Apúntate para asegurarte las condiciones iniciales.',
      faqs: [
        { q: '¿Puedo gestionar muchos clientes a la vez?', a: 'Sí, cada cliente tiene su propio expediente y enlace independiente.' },
        { q: '¿Mis clientes necesitan crear una cuenta?', a: 'No. Reciben un enlace y suben los documentos directamente, sin registro.' },
        { q: '¿Puedo usar la misma lista cada cierre?', a: 'Sí, puedes personalizarla una vez y reutilizarla como plantilla.' },
        {
          q: '¿Cuándo estará disponible para todos?',
          a: 'Ahora puedes probarlo con datos ficticios desde esta página; el acceso anticipado te da prioridad cuando abramos el producto completo.',
        },
      ],
      finalCta: 'Pruébalo ahora con un expediente de gestoría ficticio',
    },
    landlord: {
      name: 'Propietarios particulares',
      tagline: 'Un mensaje para todos. Un enlace para cada uno.',
      intro:
        'Cuando publicas un piso en alquiler, decenas de personas aplican el mismo día. Crea un expediente y comparte un enlace individual con cada interesado, sin repetir la misma conversación una y otra vez.',
      painPoints: [
        'Decenas de mensajes repetidos cada vez que publicas un anuncio',
        'Documentación de cada interesado mezclada entre correo y WhatsApp',
        'Difícil comparar quién tiene toda la documentación antes de decidir',
      ],
      cta: 'Ver cómo funciona para propietarios particulares',
      valueProp: 'InverDocs no es un sitio donde guardar documentos: es quien te ahorra repetir la misma conversación con cada interesado.',
      useCases: [
        'Publicas un anuncio: envía el mismo enlace a todos los interesados que escriben el primer día.',
        'Comparas candidatos: ves de un vistazo quién ya ha enviado toda la documentación y quién no.',
        'Eliges al inquilino: compartes el expediente solo con la persona elegida.',
      ],
      docExamples: ['DNI o NIE del candidato', 'Justificante de ingresos', 'Vida laboral', 'Aval bancario o fiador'],
      howItWorks: [
        { title: 'Elige la plantilla de alquiler', body: 'La lista de documentos necesarios se genera automáticamente.' },
        { title: 'Comparte el mismo enlace', body: 'Cada interesado lo abre y sube sus documentos por separado.' },
        { title: 'Compara quién tiene el expediente completo', body: 'Ves al instante quién lo ha enviado todo y quién no.' },
      ],
      comparisonTraditional: [
        'Repetir la misma explicación a cada persona que escribe',
        'Documentos de distintos candidatos mezclados en el mismo chat',
        'No saber quién ha enviado todo y quién no',
        'Decidir sin tener toda la información a mano',
      ],
      comparisonInverdocs: [
        'Un solo enlace para todos los interesados',
        'Documentos de cada candidato separados automáticamente',
        'Estado de cada candidato a la vista',
        'Decisión más fácil con toda la información junta',
      ],
      benefits: [
        'Menos mensajes repetidos por cada anuncio',
        'Candidatos que saben exactamente qué deben enviar',
        'Comparación más sencilla entre candidatos',
        'Menos tiempo para cerrar el alquiler',
      ],
      pricingNote:
        'Todavía estamos en acceso anticipado: los precios definitivos se confirmarán antes del lanzamiento. Apúntate para asegurarte las condiciones iniciales.',
      faqs: [
        { q: '¿Puedo compartir el mismo enlace con varios interesados?', a: 'Sí, cada persona que lo abre sube sus propios documentos por separado.' },
        { q: '¿Los interesados necesitan crear una cuenta?', a: 'No. Abren el enlace y suben los documentos directamente, sin registro.' },
        {
          q: '¿Qué pasa si recibo muchos candidatos?',
          a: 'Puedes ver el estado de cada uno desde el mismo expediente, sin abrir conversaciones por separado.',
        },
        {
          q: '¿Cuándo estará disponible para todos?',
          a: 'Ahora puedes probarlo con datos ficticios desde esta página; el acceso anticipado te da prioridad cuando abramos el producto completo.',
        },
      ],
      finalCta: 'Pruébalo ahora con un expediente de alquiler ficticio',
    },
  },

  pricing: {
    title: 'Precios orientativos',
    intro:
      'Precios provisionales en EUR al mes + IVA, mientras validamos el producto. Sin cobro ni compromiso al apuntarte al acceso anticipado.',
    prelaunchNote: 'Prelanzamiento — precios sujetos a cambios antes del lanzamiento.',
    plans: [
      {
        id: 'starter',
        name: 'Starter',
        price: '29€/mes',
        features: ['1 usuario', '10 expedientes activos', 'Plantillas, enlaces y seguimiento'],
        cta: 'Elegir Starter',
      },
      {
        id: 'professional',
        name: 'Professional',
        price: '49€/mes',
        features: ['3 usuarios', '50 expedientes activos', 'Recordatorios y personalización'],
        cta: 'Elegir Professional',
        highlighted: true,
      },
      {
        id: 'business',
        name: 'Business',
        price: '99€/mes',
        features: ['10 usuarios', '200 expedientes activos', 'Equipos y permisos avanzados'],
        cta: 'Elegir Business',
      },
    ],
  },

  earlyAccess: {
    title: 'Acceso anticipado',
    intro: 'Apúntate para ser de los primeros en probar InverDocs. Sin coste ni compromiso.',
    emailLabel: 'Correo profesional',
    sectorLabel: 'Sector',
    sectorOptions: {
      realEstate: 'Inmobiliarias',
      mortgage: 'Intermediarios hipotecarios',
      property: 'Administradores de fincas',
      accounting: 'Gestorías y asesorías',
      landlord: 'Propietario particular',
      other: 'Otro',
    },
    planLabel: 'Plan de interés (opcional)',
    planOptions: {
      unknown: 'Todavía no lo sé',
      starter: 'Starter',
      professional: 'Professional',
      business: 'Business',
    },
    consentText: 'Al enviar, aceptas que te contactemos sobre InverDocs. No compartiremos tu correo con terceros.',
    submitLabel: 'Enviar',
    successTitle: '¡Gracias!',
    successBody: 'Hemos registrado tu interés. Te contactaremos cuando abramos el acceso anticipado.',
    verificationNote: 'Te enviaremos un correo para confirmar tu dirección. No compartiremos tu correo con terceros.',
    errorGeneric: 'No hemos podido enviar el formulario. Inténtalo de nuevo en unos minutos.',
  },

  features: {
    title: 'Funcionalidades',
    intro: 'Lo que hace útil a InverDocs desde el primer expediente.',
    items: [
      {
        title: 'Plantillas por sector',
        body: 'Elige la plantilla de tu sector y empieza con los documentos que ya sabes que necesitarás.',
      },
      {
        title: 'Enlace único revocable',
        body: 'Un enlace por expediente, sin cuenta para el cliente, que puedes revocar cuando haga falta.',
      },
      {
        title: 'Seguimiento en tiempo real',
        body: 'Ves el estado de cada expediente y qué falta, sin tener que preguntar.',
      },
      {
        title: 'Recordatorios automáticos',
        body: 'Disponible en los planes Professional y Business: recordatorios para que el cliente no se olvide.',
      },
      {
        title: 'Equipos y permisos',
        body: 'Disponible en el plan Business: varios usuarios con permisos diferenciados.',
      },
    ],
  },

  security: {
    title: 'Seguridad',
    intro: 'Separamos claramente lo que ya es real hoy (esta web) de lo previsto para el futuro producto.',
    currentTitle: 'En esta web, hoy',
    currentItems: [
      'Conexión cifrada (HTTPS) servida por Cloudflare.',
      'El formulario de acceso anticipado ya guarda tus datos y te envía un correo de verificación real, con enlaces de un solo uso que caducan a las 24 horas.',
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
    body: 'InverDocs nace en Catalunya para resolver un problema muy concreto: la recopilación de documentos con clientes consume demasiado tiempo a profesionales de sectores como el inmobiliario, las hipotecas, la administración de fincas y las gestorías. Estamos en fase de validación: antes de construir el producto completo, queremos confirmar con vosotros que merece la pena hacerlo. Todavía no somos un equipo amplio ni tenemos un historial — eso es, deliberadamente, el principio.',
  },

  howItWorks: {
    title: 'Cómo funciona',
    intro: 'Tres pasos, sin que tu cliente necesite ninguna cuenta.',
  },

  integrationsPage: {
    title: 'Almacenamiento e integraciones',
    intro: 'Los documentos se guardan en tu propio espacio, no en el nuestro.',
  },

  contact: {
    title: 'Contacto',
    intro: 'Escríbenos directamente; somos una empresa pequeña en fase de validación, así que respondemos nosotros mismos.',
    emailLabel: 'Correo',
    note: 'Todavía no tenemos un equipo de soporte amplio ni un horario garantizado de respuesta — te escribiremos en cuanto podamos.',
  },

  demo: {
    title: 'Demo interactiva',
    intro: 'Prueba el flujo completo con un expediente ficticio. No se sube ningún archivo real ni se pide ningún dato real.',
    caseLabel: 'Expediente ficticio',
    caseName: 'Alquiler — Piso en el Eixample, 3º 2ª',
    createLinkButton: 'Crea el enlace ficticio',
    linkLabel: 'Enlace ficticio para el inquilino',
    linkValue: 'inverdocs.com/d/demo-7f3a2b',
    docsTitle: 'Documentos solicitados (ficticios)',
    docs: [
      { id: 'id', label: 'DNI o NIE' },
      { id: 'payslips', label: 'Últimas 3 nóminas' },
      { id: 'contract', label: 'Contrato de trabajo' },
      { id: 'guarantee', label: 'Aval bancario o fiador' },
    ],
    statusPending: 'Pendiente',
    statusReceived: 'Recibido',
    sendButton: 'Envía el enlace (simulado)',
    progressTitle: 'Progreso del expediente',
    markReceivedHint: 'Haz clic en un documento para simular que se ha recibido.',
    reminderButton: 'Envía un recordatorio (simulado)',
    reminderSent: 'Recordatorio simulado enviado — no se ha enviado ningún correo real.',
    reviewTitle: 'Revisión',
    reviewComplete: 'Todos los documentos ficticios están marcados como recibidos. Puedes marcar el expediente como revisado.',
    reviewPending: 'Todavía faltan documentos por recibir.',
    resetButton: 'Reinicia la demo',
    disclaimer:
      'Esta demo es totalmente local: no se sube ningún archivo, no se guarda ni se envía ningún dato, y no representa a ningún cliente ni expediente real.',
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
        body: 'Este sitio web (inverdocs.com) presenta InverDocs, un proyecto en fase de validación comercial. Todavía no ofrece el producto completo descrito: es una página de presentación y un formulario de acceso anticipado para recoger interés real de profesionales de los sectores inmobiliario, hipotecario, de administración de fincas, de gestoría y de alquiler particular.',
      },
      {
        heading: 'Condiciones de uso',
        body: 'El uso de este sitio web implica la aceptación de estas condiciones. Te comprometes a hacer un uso lícito del mismo, sin perjudicar los derechos de terceros ni el funcionamiento del sitio. No se permite introducir datos de terceros sin su consentimiento, ni utilizar el formulario de acceso anticipado con finalidades distintas de las previstas.',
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
        body: 'Cuando te apuntas al acceso anticipado, tratamos: tu correo electrónico, el sector profesional que indicas, el idioma, y opcionalmente el plan por el que muestras interés. También registramos datos técnicos de atribución (fuente, campaña, página de entrada) si llegas desde un enlace con parámetros de seguimiento, y tu dirección IP de forma temporal para prevenir abuso del formulario (límite de peticiones y verificación anti-robots).',
      },
      {
        heading: 'Finalidad y base jurídica',
        body: 'Tratamos estos datos para gestionar la lista de acceso anticipado, contactarte sobre el proyecto y, si lo indicas expresamente, para valorarte como candidato a una entrevista o piloto. La base jurídica es tu consentimiento explícito al marcar la casilla correspondiente del formulario.',
      },
      {
        heading: 'Conservación',
        body: 'Conservamos tus datos mientras puedan ser útiles para contactarte sobre el acceso anticipado, o hasta que solicites su supresión. Puedes pedir en cualquier momento que eliminemos tus datos escribiendo a hola@inverdocs.com; la solicitud se gestiona manualmente desde nuestro panel interno.',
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
    intro: 'Para terminar de registrarte en el acceso anticipado, confirma que este correo es tuyo.',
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
