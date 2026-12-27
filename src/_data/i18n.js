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
};
