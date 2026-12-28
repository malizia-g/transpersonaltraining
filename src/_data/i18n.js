// Interface strings for pages that are not in English. English is not listed:
// the templates hold the English text, and `{{ 'Training Overview' | t(lang) }}`
// returns it unchanged on English pages. On any other page a string missing
// from `ui` stops the build, so nothing slips through half translated.
//
// The translated pages are entry points for people arriving from a search
// engine; the rest of the site stays in English. Hence `notice`, at the top of
// each of them, and `closing`, at the end. How to add a page: docs/i18n/README.md.
module.exports = {
  it: {
    ogLocale: 'it_IT',
    months: ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'],
    // Fabio's wording (Dec 2026), the same on every language. `lectures`
    // and `seminars` are the linked words that open the last two sentences.
    notice: {
      translated: 'Questa pagina è stata tradotta in italiano.',
      lectures: 'Le lezioni e i webinar',
      live: 'possono essere tradotti in tempo reale.',
      seminars: 'I seminari',
      languages: 'sono in inglese per la parte West e in russo per la parte Est della scuola.',
    },
    readInEnglish: 'Leggi questa pagina in inglese',
    closing: {
      kicker: 'Il nostro corso',
      heading: 'Vuoi saperne di più?',
      source: 'Le informazioni di questo articolo sono tratte dalle lezioni del nostro corso in counseling transpersonale e respirazione olotropica.',
      invite: 'Se vuoi partecipare a un seminario o a un webinar, o semplicemente avere informazioni, contattaci.',
      contact: 'Contattaci',
      site: 'Vai al sito in inglese',
    },
    weekends: {
      heading: 'Prossimi weekend',
      empty: 'Le nuove date arrivano presto.',
      ask: 'Chiedi informazioni',
      all: 'Tutti i seminari (in inglese)',
    },
    ui: {
      'Loading...': 'Caricamento...',
      'Contact Us': 'Contattaci',
      'Training': 'Formazione',
      'Resources': 'Risorse',
      'Connect': 'Contatti',
      'Training Overview': 'La formazione',
      'Curriculum': 'Programma',
      'Our Teachers': 'I docenti',
      'In Person Seminars': 'Seminari in presenza',
      'Venues': 'Sedi',
      'Lectures Schedule': 'Calendario delle lezioni',
      'What is Transpersonal Psychology': 'Cos\'è la psicologia transpersonale',
      'Become a Practice Client': 'Diventa cliente per la pratica',
      'School Pillars': 'I pilastri della scuola',
      'Recommended Reading': 'Letture consigliate',
      'Collaborations': 'Collaborazioni',
      'Learning platform': 'Piattaforma didattica',
      'Old website': 'Vecchio sito',
      'School Leadership': 'Direzione della scuola',
      'West office': 'Ufficio West',
      'East office': 'Ufficio East',
      'Privacy Policy': 'Privacy (in inglese)',
      'Privacy': 'Privacy (in inglese)',
      'Legal Notice': 'Note legali (in inglese)',
      'Educating therapists for a revolution of consciousness through transpersonal psychotherapy and breathwork.': 'Formazione in counseling transpersonale e respirazione olotropica, per una rivoluzione della coscienza.',
      'Educating therapists for a revolution of consciousness.': 'Formazione per una rivoluzione della coscienza.',
    },
  },
  de: {
    ogLocale: 'de_DE',
    months: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
    dayMark: '.', // 6.–11. April
    notice: {
      translated: 'Diese Seite wurde ins Deutsche übersetzt.',
      lectures: 'Die Vorlesungen und Webinare',
      live: 'können in Echtzeit übersetzt werden.',
      seminars: 'Die Seminare',
      languages: 'finden im West-Programm der Schule auf Englisch und im Ost-Programm auf Russisch statt.',
    },
    readInEnglish: 'Diese Seite auf Englisch lesen',
    // The school's training and certificates are "Counseling" (Fabio, December 2026):
    // third year counseling, fourth year advanced counseling ("Psychotherapie, wo
    // gesetzlich zulässig"). General text may say "Psychotherapie".
    closing: {
      kicker: 'Unsere Ausbildung',
      heading: 'Möchten Sie mehr erfahren?',
      source: 'Die Informationen in diesem Artikel stammen aus den Vorlesungen unserer Ausbildung in transpersonalem Counseling und Holotropem Atmen.',
      invite: 'Wenn Sie an einem Seminar oder Webinar teilnehmen möchten oder einfach Fragen haben, schreiben Sie uns.',
      contact: 'Kontakt aufnehmen',
      site: 'Zur englischen Website',
    },
    weekends: {
      heading: 'Nächste Wochenenden',
      empty: 'Neue Termine folgen in Kürze.',
      ask: 'Informationen anfragen',
      all: 'Alle Seminare (auf Englisch)',
    },
    ui: {
      'Loading...': 'Wird geladen...',
      'Contact Us': 'Kontakt',
      'Training': 'Ausbildung',
      'Resources': 'Ressourcen',
      'Connect': 'Kontakt',
      'Training Overview': 'Die Ausbildung',
      'Curriculum': 'Lehrplan',
      'Our Teachers': 'Unsere Lehrenden',
      'In Person Seminars': 'Präsenzseminare',
      'Venues': 'Seminarorte',
      'Lectures Schedule': 'Vorlesungskalender',
      'What is Transpersonal Psychology': 'Was ist transpersonale Psychologie',
      'Become a Practice Client': 'Übungsklient werden',
      'School Pillars': 'Die Säulen der Schule',
      'Recommended Reading': 'Leseempfehlungen',
      'Collaborations': 'Kooperationen',
      'Learning platform': 'Lernplattform',
      'Old website': 'Alte Website',
      'School Leadership': 'Leitung der Schule',
      'West office': 'Büro West',
      'East office': 'Büro Ost',
      'Privacy Policy': 'Datenschutz (auf Englisch)',
      'Privacy': 'Datenschutz (auf Englisch)',
      'Legal Notice': 'Rechtlicher Hinweis (auf Englisch)',
      'Educating therapists for a revolution of consciousness through transpersonal psychotherapy and breathwork.': 'Ausbildung in transpersonalem Counseling und Holotropem Atmen, für eine Revolution des Bewusstseins.',
      'Educating therapists for a revolution of consciousness.': 'Ausbildung für eine Revolution des Bewusstseins.',
    },
  },
};
