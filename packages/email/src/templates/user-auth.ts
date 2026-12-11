import type { Locale } from '@inverdocs/i18n';

// Mismo patrón que verification.ts (correo plano, sin librería de
// renderizado) para las dos transacciones del usuario registrado:
// verificar su email y restablecer su contraseña.

interface UserAuthCopy {
  verifySubject: string;
  verifyGreeting: string;
  verifyBody: string;
  verifyButton: string;
  resetSubject: string;
  resetGreeting: string;
  resetBody: string;
  resetButton: string;
  ignore: string;
}

const COPY: Record<Locale, UserAuthCopy> = {
  ca: {
    verifySubject: 'Confirma el teu correu — InverDocs',
    verifyGreeting: 'Hola,',
    verifyBody: 'Confirma el teu correu per activar el teu compte d\'InverDocs.',
    verifyButton: 'Confirmar correu',
    resetSubject: 'Restableix la teva contrasenya — InverDocs',
    resetGreeting: 'Hola,',
    resetBody: 'Hem rebut una sol·licitud per restablir la contrasenya del teu compte. Si no has sigut tu, pots ignorar aquest missatge.',
    resetButton: 'Restablir contrasenya',
    ignore: 'Aquest enllaç caduca en 1 hora i només es pot usar una vegada.',
  },
  es: {
    verifySubject: 'Confirma tu correo — InverDocs',
    verifyGreeting: 'Hola,',
    verifyBody: 'Confirma tu correo para activar tu cuenta de InverDocs.',
    verifyButton: 'Confirmar correo',
    resetSubject: 'Restablece tu contraseña — InverDocs',
    resetGreeting: 'Hola,',
    resetBody: 'Hemos recibido una solicitud para restablecer la contraseña de tu cuenta. Si no has sido tú, puedes ignorar este mensaje.',
    resetButton: 'Restablecer contraseña',
    ignore: 'Este enlace caduca en 1 hora y solo se puede usar una vez.',
  },
  en: {
    verifySubject: 'Confirm your email — InverDocs',
    verifyGreeting: 'Hi,',
    verifyBody: 'Confirm your email to activate your InverDocs account.',
    verifyButton: 'Confirm email',
    resetSubject: 'Reset your password — InverDocs',
    resetGreeting: 'Hi,',
    resetBody: "We received a request to reset your account's password. If this wasn't you, you can ignore this message.",
    resetButton: 'Reset password',
    ignore: 'This link expires in 1 hour and can only be used once.',
  },
  fr: {
    verifySubject: 'Confirmez votre e-mail — InverDocs',
    verifyGreeting: 'Bonjour,',
    verifyBody: 'Confirmez votre e-mail pour activer votre compte InverDocs.',
    verifyButton: "Confirmer l'e-mail",
    resetSubject: 'Réinitialisez votre mot de passe — InverDocs',
    resetGreeting: 'Bonjour,',
    resetBody: "Nous avons reçu une demande de réinitialisation du mot de passe de votre compte. Si ce n'était pas vous, vous pouvez ignorer ce message.",
    resetButton: 'Réinitialiser le mot de passe',
    ignore: 'Ce lien expire dans 1 heure et ne peut être utilisé qu\'une seule fois.',
  },
  de: {
    verifySubject: 'Bestätige deine E-Mail — InverDocs',
    verifyGreeting: 'Hallo,',
    verifyBody: 'Bestätige deine E-Mail, um dein InverDocs-Konto zu aktivieren.',
    verifyButton: 'E-Mail bestätigen',
    resetSubject: 'Setze dein Passwort zurück — InverDocs',
    resetGreeting: 'Hallo,',
    resetBody: 'Wir haben eine Anfrage erhalten, das Passwort deines Kontos zurückzusetzen. Falls das nicht du warst, kannst du diese Nachricht ignorieren.',
    resetButton: 'Passwort zurücksetzen',
    ignore: 'Dieser Link läuft in 1 Stunde ab und kann nur einmal verwendet werden.',
  },
  it: {
    verifySubject: 'Conferma la tua email — InverDocs',
    verifyGreeting: 'Ciao,',
    verifyBody: 'Conferma la tua email per attivare il tuo account InverDocs.',
    verifyButton: 'Conferma email',
    resetSubject: 'Reimposta la tua password — InverDocs',
    resetGreeting: 'Ciao,',
    resetBody: 'Abbiamo ricevuto una richiesta per reimpostare la password del tuo account. Se non sei stato tu, puoi ignorare questo messaggio.',
    resetButton: 'Reimposta password',
    ignore: 'Questo link scade in 1 ora e può essere usato solo una volta.',
  },
  pt: {
    verifySubject: 'Confirma o teu email — InverDocs',
    verifyGreeting: 'Olá,',
    verifyBody: 'Confirma o teu email para ativar a tua conta InverDocs.',
    verifyButton: 'Confirmar email',
    resetSubject: 'Repõe a tua palavra-passe — InverDocs',
    resetGreeting: 'Olá,',
    resetBody: 'Recebemos um pedido para repor a palavra-passe da tua conta. Se não foste tu, podes ignorar esta mensagem.',
    resetButton: 'Repor palavra-passe',
    ignore: 'Este link expira em 1 hora e só pode ser usado uma vez.',
  },
};

function wrap(button: string, url: string, greeting: string, body: string, ignore: string): { html: string; text: string } {
  const html = `<!doctype html><html><body style="font-family:sans-serif;color:#12372A;background:#F7F8F3;padding:24px">
<p>${greeting}</p>
<p>${body}</p>
<p><a href="${url}" style="display:inline-block;background:#287D68;color:#fff;padding:10px 20px;border-radius:8px;text-decoration:none">${button}</a></p>
<p style="color:#6b7a73;font-size:13px">${ignore}</p>
</body></html>`;
  const text = `${greeting}\n\n${body}\n\n${button}: ${url}\n\n${ignore}`;
  return { html, text };
}

export function renderUserVerificationEmail(locale: Locale, verifyUrl: string) {
  const c = COPY[locale];
  return { subject: c.verifySubject, ...wrap(c.verifyButton, verifyUrl, c.verifyGreeting, c.verifyBody, c.ignore) };
}

export function renderPasswordResetEmail(locale: Locale, resetUrl: string) {
  const c = COPY[locale];
  return { subject: c.resetSubject, ...wrap(c.resetButton, resetUrl, c.resetGreeting, c.resetBody, c.ignore) };
}
