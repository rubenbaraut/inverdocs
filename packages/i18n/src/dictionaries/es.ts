import type { Dictionary } from '../types';

export default {
  languageSwitchLabel: 'Idioma',
  suggestionTemplate: 'Parece que prefieres {lang}. ¿Quieres ver esta página en {lang}?',
  suggestionAccept: 'Cambiar',
  suggestionDismiss: 'No, gracias',

  nav: {
    solutions: 'Soluciones',
    pricing: 'Precios',
    earlyAccess: 'Acceso anticipado',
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
    sectorsTitle: 'Pensado para tu sector',
    sectorsBody:
      'Cada sector tiene sus propios documentos, plazos y quebraderos de cabeza. InverDocs se adapta al tuyo, no al revés.',
    sectorsCta: 'Ver todos los sectores',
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
    prototypeNote:
      'Vista previa del formulario: el envío real se activará cuando conectemos el backend (Fase 5). Ahora mismo no se guarda ni se envía ningún dato.',
  },
} satisfies Dictionary;
