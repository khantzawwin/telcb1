// The B2 grammar list. Each topic is its own page with a reference part and a
// drill; finishing the drill sets sessions/{today}.{sessionKey}.completed.
// Add new B2 topics here (and a route in App.jsx).
export const B2_TOPICS = [
  {
    id: 'vergangenheit',
    title: 'Die 3 Vergangenheitsformen',
    subtitle: 'Perfekt · Präteritum · Plusquamperfekt',
    sessionKey: 'b2_vergangenheit',
  },
  {
    id: 'konjunktiv',
    title: 'Konjunktiv II',
    subtitle: 'würde + Infinitiv · Wünsche · irreale Bedingungen',
    sessionKey: 'b2_konjunktiv',
  },
  {
    id: 'umzu',
    title: 'um … zu',
    subtitle: 'Ziel & Zweck · damit · ohne … zu · statt … zu',
    sessionKey: 'b2_umzu',
  },
  {
    id: 'adjektive',
    title: 'Adjektivendungen',
    subtitle: 'Alle Fälle · bestimmter, unbestimmter & kein Artikel',
    sessionKey: 'b2_adjektive',
  },
  {
    id: 'indirekt',
    title: 'Indirekte Rede',
    subtitle: 'Konjunktiv I · er sagt, er sei … · Fragen & Bitten',
    sessionKey: 'b2_indirekt',
  },
  {
    id: 'relativ',
    title: 'Relativsätze',
    subtitle: 'der · den · dem · dessen / deren · mit Präposition',
    sessionKey: 'b2_relativ',
  },
  {
    id: 'zeit',
    title: 'Temporale Präpositionen',
    subtitle: 'um · am · im · bei · seit · vor · während …',
    sessionKey: 'b2_zeit',
  },
  {
    id: 'doppelkonnektoren',
    title: 'Doppelkonnektoren',
    subtitle: 'sowohl … als auch · weder … noch · zwar … aber · je … desto',
    sessionKey: 'b2_doppelkonnektoren',
  },
  {
    id: 'passiv',
    title: 'Passiv',
    subtitle: 'Vorgangspassiv · alle Zeiten · Modalverben · Zustandspassiv',
    sessionKey: 'b2_passiv',
  },
  {
    id: 'kausal',
    title: 'Kausale Satzverbindungen',
    subtitle: 'weil · da · sodass · denn · nämlich · deshalb · aufgrund',
    sessionKey: 'b2_kausal',
  },
  {
    id: 'modal',
    title: 'Modalsätze',
    subtitle: 'Wie? · indem · dadurch, dass · durch + Akkusativ',
    sessionKey: 'b2_modal',
  },
  {
    id: 'nomenverb',
    title: 'Nomen-Verb-Verbindungen',
    subtitle: 'zur Verfügung stellen · in Kauf nehmen · zur Sprache kommen …',
    sessionKey: 'b2_nomenverb',
  },
  {
    id: 'vorsilben',
    title: 'Vorsilben ver- & zer-',
    subtitle: 'sich verspäten · vergrößern · zerreißen · zerbrechen',
    sessionKey: 'b2_vorsilben',
  },
  {
    id: 'praepverben',
    title: 'Verben mit Präpositionen',
    subtitle: 'Kasus · worauf / auf wen · daran, darauf … (Pronominaladverbien)',
    sessionKey: 'b2_praepverben',
  },
  {
    id: 'genitiv',
    title: 'Präpositionen mit Genitiv',
    subtitle: 'wegen · trotz · während · dank · angesichts · mangels · bezüglich …',
    sessionKey: 'b2_genitiv',
  },
  {
    id: 'futur',
    title: 'Futur I & Futur II',
    subtitle: 'werden + Infinitiv · mit Modalverb · Passiv · bis 2030 … gefunden haben',
    sessionKey: 'b2_futur',
  },
  {
    id: 'verben',
    title: 'Unregelmäßige Verben',
    subtitle: 'Nach Vokalwechsel gruppiert (ei – ie – ie …)',
    sessionKey: 'b2_verben',
  },
].map(t => ({ ...t, to: `/grammar/b2/${t.id}` }))

export const b2Topic = id => B2_TOPICS.find(t => t.id === id)
