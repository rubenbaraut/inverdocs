import type { Locale } from '@inverdocs/i18n';

// Simplificación consciente: TECHNICAL_SPEC.md propone React Email para las
// plantillas; para esta primera pasada de Fase 5 se usa HTML/texto plano
// simple (sin dependencia nueva de renderizado de componentes), ya que el
// contenido es un único correo breve. No cambia el comportamiento funcional;
// revisar si se añaden más plantillas/variantes visuales en el futuro.

interface VerificationCopy {
  subject: string;
  greeting: string;
  body: string;
  button: string;
  ignore: string;
}

const COPY: Record<Locale, VerificationCopy> = {
  ca: {
    subject: 'Confirma el teu correu — InverDocs',
    greeting: 'Hola,',
    body: 'Gràcies per apuntar-te a l\'accés anticipat d\'InverDocs. Confirma el teu correu per completar el registre.',
    button: 'Confirmar correu',
    ignore: 'Si no has sol·licitat això, pots ignorar aquest missatge.',
  },
  es: {
    subject: 'Confirma tu correo — InverDocs',
    greeting: 'Hola,',
    body: 'Gracias por apuntarte al acceso anticipado de InverDocs. Confirma tu correo para completar el registro.',
    button: 'Confirmar correo',
    ignore: 'Si no has solicitado esto, puedes ignorar este mensaje.',
  },
  en: {
    subject: 'Confirm your email — InverDocs',
    greeting: 'Hi,',
    body: 'Thanks for signing up for InverDocs early access. Confirm your email to complete your registration.',
    button: 'Confirm email',
    ignore: "If you didn't request this, you can ignore this message.",
  },
  fr: {
    subject: 'Confirmez votre e-mail — InverDocs',
    greeting: 'Bonjour,',
    body: "Merci de vous être inscrit à l'accès anticipé d'InverDocs. Confirmez votre e-mail pour terminer l'inscription.",
    button: "Confirmer l'e-mail",
    ignore: "Si vous n'êtes pas à l'origine de cette demande, ignorez ce message.",
  },
  de: {
    subject: 'Bestätige deine E-Mail — InverDocs',
    greeting: 'Hallo,',
    body: 'Danke für deine Anmeldung zum frühen Zugang von InverDocs. Bestätige deine E-Mail, um die Registrierung abzuschließen.',
    button: 'E-Mail bestätigen',
    ignore: 'Falls du das nicht angefordert hast, kannst du diese Nachricht ignorieren.',
  },
  it: {
    subject: 'Conferma la tua email — InverDocs',
    greeting: 'Ciao,',
    body: "Grazie per esserti iscritto all'accesso anticipato di InverDocs. Conferma la tua email per completare la registrazione.",
    button: 'Conferma email',
    ignore: 'Se non hai richiesto questo, puoi ignorare questo messaggio.',
  },
  pt: {
    subject: 'Confirma o teu email — InverDocs',
    greeting: 'Olá,',
    body: 'Obrigado por te inscreveres no acesso antecipado do InverDocs. Confirma o teu email para completar o registo.',
    button: 'Confirmar email',
    ignore: 'Se não pediste isto, podes ignorar esta mensagem.',
  },
};

export function renderVerificationEmail(
  locale: Locale,
  verifyUrl: string,
): { subject: string; html: string; text: string } {
  const c = COPY[locale];
  const html = `<!doctype html><html lang="${locale}"><body style="font-family:sans-serif;color:#12372A;background:#F7F8F3;padding:24px">
<p>${c.greeting}</p>
<p>${c.body}</p>
<p><a href="${verifyUrl}" style="display:inline-block;background:#287D68;color:#fff;padding:10px 20px;border-radius:8px;text-decoration:none">${c.button}</a></p>
<p style="color:#6b7a73;font-size:13px">${c.ignore}</p>
</body></html>`;
  const text = `${c.greeting}\n\n${c.body}\n\n${c.button}: ${verifyUrl}\n\n${c.ignore}`;
  return { subject: c.subject, html, text };
}
