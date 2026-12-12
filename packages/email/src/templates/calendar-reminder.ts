import type { Locale } from '@inverdocs/i18n';

// Mismo patrón que verification.ts / user-auth.ts: HTML/texto plano simple,
// sin dependencia de renderizado. Un único correo cubre los tres tipos de
// aviso (ocurrencia próxima, resumen semanal, resumen mensual) para no
// multiplicar plantillas casi idénticas.

export type CalendarReminderKind = 'occurrence' | 'weekly_summary' | 'monthly_summary';

interface CalendarReminderCopy {
  occurrenceSubject: string;
  weeklySubject: string;
  monthlySubject: string;
  greeting: string;
  occurrenceIntro: string;
  weeklyIntro: string;
  monthlyIntro: string;
  button: string;
  footer: string;
}

const COPY: Record<Locale, CalendarReminderCopy> = {
  ca: {
    occurrenceSubject: 'Recordatori: un esdeveniment s\'acosta — InverDocs',
    weeklySubject: 'El teu resum setmanal — InverDocs',
    monthlySubject: 'El teu resum mensual — InverDocs',
    greeting: 'Hola,',
    occurrenceIntro: 'Tens aquest esdeveniment pendent al teu calendari patrimonial:',
    weeklyIntro: 'Això és el que t\'espera aquesta setmana al teu calendari patrimonial:',
    monthlyIntro: 'Això és el que t\'espera aquest mes al teu calendari patrimonial:',
    button: 'Obrir el calendari',
    footer: 'Pots ajustar l\'anticipació o desactivar aquests avisos a la configuració del calendari.',
  },
  es: {
    occurrenceSubject: 'Recordatorio: un evento se acerca — InverDocs',
    weeklySubject: 'Tu resumen semanal — InverDocs',
    monthlySubject: 'Tu resumen mensual — InverDocs',
    greeting: 'Hola,',
    occurrenceIntro: 'Tienes este evento pendiente en tu calendario patrimonial:',
    weeklyIntro: 'Esto es lo que te espera esta semana en tu calendario patrimonial:',
    monthlyIntro: 'Esto es lo que te espera este mes en tu calendario patrimonial:',
    button: 'Abrir el calendario',
    footer: 'Puedes ajustar la anticipación o desactivar estos avisos en la configuración del calendario.',
  },
  en: {
    occurrenceSubject: 'Reminder: an upcoming event — InverDocs',
    weeklySubject: 'Your weekly summary — InverDocs',
    monthlySubject: 'Your monthly summary — InverDocs',
    greeting: 'Hi,',
    occurrenceIntro: 'You have this upcoming event in your wealth calendar:',
    weeklyIntro: 'Here is what is coming up this week in your wealth calendar:',
    monthlyIntro: 'Here is what is coming up this month in your wealth calendar:',
    button: 'Open calendar',
    footer: 'You can adjust the advance notice or turn these reminders off in the calendar settings.',
  },
  fr: {
    occurrenceSubject: 'Rappel : un événement approche — InverDocs',
    weeklySubject: 'Votre résumé hebdomadaire — InverDocs',
    monthlySubject: 'Votre résumé mensuel — InverDocs',
    greeting: 'Bonjour,',
    occurrenceIntro: 'Cet événement est à venir dans votre calendrier patrimonial :',
    weeklyIntro: 'Voici ce qui vous attend cette semaine dans votre calendrier patrimonial :',
    monthlyIntro: 'Voici ce qui vous attend ce mois-ci dans votre calendrier patrimonial :',
    button: 'Ouvrir le calendrier',
    footer: 'Vous pouvez ajuster le délai d\'anticipation ou désactiver ces rappels dans les paramètres du calendrier.',
  },
  de: {
    occurrenceSubject: 'Erinnerung: ein bevorstehendes Ereignis — InverDocs',
    weeklySubject: 'Deine Wochenübersicht — InverDocs',
    monthlySubject: 'Deine Monatsübersicht — InverDocs',
    greeting: 'Hallo,',
    occurrenceIntro: 'Dieses Ereignis steht in deinem Vermögenskalender bevor:',
    weeklyIntro: 'Das erwartet dich diese Woche in deinem Vermögenskalender:',
    monthlyIntro: 'Das erwartet dich diesen Monat in deinem Vermögenskalender:',
    button: 'Kalender öffnen',
    footer: 'Du kannst den Vorlauf anpassen oder diese Erinnerungen in den Kalendereinstellungen abschalten.',
  },
  it: {
    occurrenceSubject: 'Promemoria: un evento in arrivo — InverDocs',
    weeklySubject: 'Il tuo riepilogo settimanale — InverDocs',
    monthlySubject: 'Il tuo riepilogo mensile — InverDocs',
    greeting: 'Ciao,',
    occurrenceIntro: 'Hai questo evento in arrivo nel tuo calendario patrimoniale:',
    weeklyIntro: 'Ecco cosa ti aspetta questa settimana nel tuo calendario patrimoniale:',
    monthlyIntro: 'Ecco cosa ti aspetta questo mese nel tuo calendario patrimoniale:',
    button: 'Apri il calendario',
    footer: 'Puoi modificare il preavviso o disattivare questi avvisi nelle impostazioni del calendario.',
  },
  pt: {
    occurrenceSubject: 'Lembrete: um evento a aproximar-se — InverDocs',
    weeklySubject: 'O teu resumo semanal — InverDocs',
    monthlySubject: 'O teu resumo mensal — InverDocs',
    greeting: 'Olá,',
    occurrenceIntro: 'Tens este evento a aproximar-se no teu calendário patrimonial:',
    weeklyIntro: 'Isto é o que te espera esta semana no teu calendário patrimonial:',
    monthlyIntro: 'Isto é o que te espera este mês no teu calendário patrimonial:',
    button: 'Abrir o calendário',
    footer: 'Podes ajustar a antecedência ou desativar estes avisos nas definições do calendário.',
  },
};

export interface CalendarReminderItem {
  title: string;
  date: string; // 'YYYY-MM-DD', ya formateada por quien llama si procede
}

export function renderCalendarReminderEmail(locale: Locale, kind: CalendarReminderKind, items: readonly CalendarReminderItem[], calendarUrl: string) {
  const c = COPY[locale];
  const subject = kind === 'occurrence' ? c.occurrenceSubject : kind === 'weekly_summary' ? c.weeklySubject : c.monthlySubject;
  const intro = kind === 'occurrence' ? c.occurrenceIntro : kind === 'weekly_summary' ? c.weeklyIntro : c.monthlyIntro;
  const itemsHtml = items.map((i) => `<li>${escapeHtml(i.title)} — ${i.date}</li>`).join('');
  const itemsText = items.map((i) => `- ${i.title} — ${i.date}`).join('\n');
  const html = `<!doctype html><html><body style="font-family:sans-serif;color:#12372A;background:#F7F8F3;padding:24px">
<p>${c.greeting}</p>
<p>${intro}</p>
<ul>${itemsHtml}</ul>
<p><a href="${calendarUrl}" style="display:inline-block;background:#287D68;color:#fff;padding:10px 20px;border-radius:8px;text-decoration:none">${c.button}</a></p>
<p style="color:#6b7a73;font-size:13px">${c.footer}</p>
</body></html>`;
  const text = `${c.greeting}\n\n${intro}\n${itemsText}\n\n${c.button}: ${calendarUrl}\n\n${c.footer}`;
  return { subject, html, text };
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]!);
}
