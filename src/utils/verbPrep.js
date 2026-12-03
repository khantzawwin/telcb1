// Verben mit festen Präpositionen (Arbeitsblatt S. 89): 16 groups × 4 verbs.
// de: example with the preposition phrase in [brackets] (shows the case).
// avoid: other prepositions that are ALSO correct with this verb (never used as wrong options).

export const PREP_GROUPS = [
  { prep: 'an', kasus: 'Dat', hook: 'Sein/Zustand: man ist „an“ etwas dran', verbs: [
    { verb: 'arbeiten', en: 'to work on', de: 'Ich arbeite gerade [an einem] neuen Projekt.', deEn: "I'm working on a new project right now." },
    { verb: 'erkranken', en: 'to fall ill with', de: 'Er ist [an einer] Grippe erkrankt.', deEn: 'He has fallen ill with flu.' },
    { verb: 'hängen', en: 'to be attached to', de: 'Sie hängt sehr [an ihrer] Heimatstadt.', deEn: 'She is very attached to her home town.' },
    { verb: 'teilnehmen', en: 'to take part in', de: 'Wir nehmen [an der] Messe in Frankfurt teil.', deEn: "We're taking part in the trade fair in Frankfurt." },
  ]},
  { prep: 'an', kasus: 'Akk', hook: 'Kopf/Gedanken gehen „an“ etwas hin', verbs: [
    { verb: 'glauben', en: 'to believe in', de: 'Ich glaube [an dich].', deEn: 'I believe in you.' },
    { verb: 'denken', en: 'to think of / remember', de: 'Denk [an den] Termin morgen!', deEn: "Don't forget tomorrow's appointment!", avoid: ['über'] },
    { verb: 'sich gewöhnen', en: 'to get used to', de: 'Ich habe mich [an das] Wetter in Deutschland gewöhnt.', deEn: "I've got used to the weather in Germany." },
    { verb: 'sich erinnern', en: 'to remember', de: 'Erinnerst du dich [an unseren] ersten Deutschkurs?', deEn: 'Do you remember our first German course?' },
  ]},
  { prep: 'auf', kasus: 'Dat', hook: 'Nur die 4 „be-“-Verben! Alle anderen auf-Verben → Akk.', verbs: [
    { verb: 'beruhen', en: 'to be based on', de: 'Der Film beruht [auf einer] wahren Geschichte.', deEn: 'The film is based on a true story.' },
    { verb: 'basieren', en: 'to be based on', de: 'Die Preise basieren [auf den] aktuellen Kosten.', deEn: 'The prices are based on current costs.' },
    { verb: 'bestehen', en: 'to insist on', de: 'Der Kunde besteht [auf einer] Rückerstattung.', deEn: 'The customer insists on a refund.', avoid: ['aus', 'in'] },
    { verb: 'beharren', en: 'to insist on (stubbornly)', de: 'Er beharrt [auf seiner] Meinung.', deEn: 'He insists on his opinion.' },
  ]},
  { prep: 'auf', kasus: 'Akk', hook: 'Blick nach vorn: warten, sich freuen (Zukunft)', verbs: [
    { verb: 'warten', en: 'to wait for', de: 'Ich warte [auf den] Bus.', deEn: "I'm waiting for the bus." },
    { verb: 'sich verlassen', en: 'to rely on', de: 'Ich kann mich immer [auf meine] Kollegin verlassen.', deEn: 'I can always rely on my colleague.' },
    { verb: 'sich freuen', en: 'to look forward to (future)', de: 'Ich freue mich [auf das] Wochenende.', deEn: "I'm looking forward to the weekend.", avoid: ['über'] },
    { verb: 'verzichten', en: 'to do without / to waive', de: 'Ich verzichte [auf den] Zucker im Kaffee.', deEn: 'I do without sugar in my coffee.' },
  ]},
  { prep: 'bei', kasus: 'Dat', hook: 'bei + Person (bei wem?)', verbs: [
    { verb: 'sich bedanken', en: 'to thank (a person)', de: 'Ich bedanke mich [bei Ihnen] für die Hilfe.', deEn: 'I thank you for your help.', avoid: ['für'] },
    { verb: 'bleiben', en: 'to stick to', de: 'Ich bleibe [bei meiner] Meinung.', deEn: "I'm sticking to my opinion." },
    { verb: 'sich beschweren', en: 'to complain to (a person)', de: 'Ich beschwere mich [beim] Chef.', deEn: "I'm complaining to the boss.", avoid: ['über'] },
    { verb: 'sich entschuldigen', en: 'to apologise to (a person)', de: 'Ich entschuldige mich [bei dir].', deEn: 'I apologise to you.', avoid: ['für'] },
  ]},
  { prep: 'für', kasus: 'Akk', hook: 'für + Sache / Zweck', verbs: [
    { verb: 'sich bedanken', en: 'to say thank you for (a thing)', de: 'Ich bedanke mich [für die] schnelle Antwort.', deEn: 'Thank you for the quick reply.', avoid: ['bei'] },
    { verb: 'sich interessieren', en: 'to be interested in', de: 'Ich interessiere mich [für] Politik.', deEn: "I'm interested in politics." },
    { verb: 'sorgen', en: 'to take care of / to provide', de: 'Die Eltern sorgen [für ihre] Kinder.', deEn: 'The parents take care of their children.' },
    { verb: 'sprechen', en: 'to speak in favour of', de: 'Die guten Noten sprechen [für ihn].', deEn: 'The good marks speak in his favour.', avoid: ['über', 'mit', 'von', 'gegen'] },
  ]},
  { prep: 'gegen', kasus: 'Akk', hook: 'Widerstand: dagegen sein', verbs: [
    { verb: 'sich wehren', en: 'to resist / defend oneself against', de: 'Die Mitarbeiter wehren sich [gegen die] Kündigungen.', deEn: 'The staff are fighting the dismissals.' },
    { verb: 'protestieren', en: 'to protest against', de: 'Viele Menschen protestieren [gegen den] Krieg.', deEn: 'Many people protest against the war.' },
    { verb: 'stimmen', en: 'to vote against', de: 'Die Mehrheit hat [gegen den] Vorschlag gestimmt.', deEn: 'The majority voted against the proposal.', avoid: ['für'] },
    { verb: 'verstoßen', en: 'to break / violate (rules)', de: 'Er hat [gegen die] Regeln verstoßen.', deEn: 'He broke the rules.' },
  ]},
  { prep: 'in', kasus: 'Dat', hook: 'in einem Bereich (wo?): irren, täuschen, üben, unterrichten', verbs: [
    { verb: 'sich irren', en: 'to be wrong about', de: 'Ich habe mich [im] Datum geirrt.', deEn: 'I got the date wrong.' },
    { verb: 'sich täuschen', en: 'to be mistaken about', de: 'Ich habe mich [in ihm] getäuscht.', deEn: 'I was wrong about him.' },
    { verb: 'sich üben', en: 'to practise (a virtue)', de: 'Er übt sich [in] Geduld.', deEn: 'He is practising patience.' },
    { verb: 'unterrichten', en: 'to teach (a subject)', de: 'Sie unterrichtet die Kinder [in] Mathematik.', deEn: 'She teaches the children maths.' },
  ]},
  { prep: 'in', kasus: 'Akk', hook: 'hinein in einen neuen Zustand (wohin?)', verbs: [
    { verb: 'sich verlieben', en: 'to fall in love with', de: 'Er hat sich [in seine] Kollegin verliebt.', deEn: 'He fell in love with his colleague.' },
    { verb: 'teilen', en: 'to divide into', de: 'Teil den Kuchen [in acht] Stücke.', deEn: 'Cut the cake into eight pieces.', avoid: ['mit'] },
    { verb: 'geraten', en: 'to get into (a situation)', de: 'Wir sind [in einen] Stau geraten.', deEn: 'We got stuck in a traffic jam.' },
    { verb: 'einwilligen', en: 'to consent to', de: 'Der Patient willigt [in die] Operation ein.', deEn: 'The patient consents to the operation.' },
  ]},
  { prep: 'mit', kasus: 'Dat', hook: 'mit = immer Dativ', verbs: [
    { verb: 'anfangen', en: 'to start with', de: 'Wir fangen [mit der] Übung an.', deEn: "We're starting with the exercise." },
    { verb: 'sich beschäftigen', en: 'to deal with / to work on', de: 'Ich beschäftige mich [mit dem] Thema Nachhaltigkeit.', deEn: "I'm working on the topic of sustainability." },
    { verb: 'rechnen', en: 'to expect / to count on', de: 'Wir rechnen [mit einer] Verspätung.', deEn: "We're expecting a delay." },
    { verb: 'sich begnügen', en: 'to make do with', de: 'Ich begnüge mich [mit einem] kleinen Zimmer.', deEn: "I'll make do with a small room." },
  ]},
  { prep: 'nach', kasus: 'Dat', hook: 'Sinne & Suche: fragen, riechen, schmecken, sich sehnen', verbs: [
    { verb: 'fragen', en: 'to ask about / for', de: 'Der Tourist fragt [nach dem] Weg.', deEn: 'The tourist asks for directions.' },
    { verb: 'riechen', en: 'to smell of', de: 'Hier riecht es [nach] Kaffee.', deEn: 'It smells of coffee here.' },
    { verb: 'schmecken', en: 'to taste of', de: 'Die Suppe schmeckt [nach] Knoblauch.', deEn: 'The soup tastes of garlic.' },
    { verb: 'sich sehnen', en: 'to long for / to miss', de: 'Ich sehne mich [nach meiner] Familie.', deEn: 'I miss my family.' },
  ]},
  { prep: 'um', kasus: 'Akk', hook: 'Es geht um etwas, das man haben will', verbs: [
    { verb: 'sich bemühen', en: 'to try to get / make an effort for', de: 'Ich bemühe mich [um eine] neue Stelle.', deEn: "I'm trying to get a new job." },
    { verb: 'beneiden', en: 'to envy (someone) for', de: 'Ich beneide dich [um deinen] Job.', deEn: 'I envy you your job.' },
    { verb: 'sich handeln', en: 'to be about (es handelt sich um)', de: 'Es handelt sich [um ein] Missverständnis.', deEn: "It's a misunderstanding." },
    { verb: 'bitten', en: 'to ask for', de: 'Darf ich Sie [um] Hilfe bitten?', deEn: 'May I ask you for help?' },
  ]},
  { prep: 'über', kasus: 'Akk', hook: 'Gefühle & Reden über etwas (immer Akk.)', verbs: [
    { verb: 'sich freuen', en: 'to be happy about (now / past)', de: 'Ich freue mich [über dein] Geschenk.', deEn: "I'm happy about your present.", avoid: ['auf'] },
    { verb: 'sich ärgern', en: 'to be annoyed about', de: 'Ich ärgere mich [über die] Verspätung.', deEn: "I'm annoyed about the delay." },
    { verb: 'diskutieren', en: 'to discuss', de: 'Wir diskutieren [über das] neue Gesetz.', deEn: "We're discussing the new law.", avoid: ['mit'] },
    { verb: 'schimpfen', en: 'to grumble about', de: 'Alle schimpfen [über das] Wetter.', deEn: 'Everyone grumbles about the weather.', avoid: ['mit'] },
  ]},
  { prep: 'von', kasus: 'Dat', hook: 'von = immer Dativ (vom = von dem)', verbs: [
    { verb: 'abhängen', en: 'to depend on', de: 'Das hängt [vom] Wetter ab.', deEn: 'That depends on the weather.' },
    { verb: 'leben', en: 'to live on', de: 'Er lebt [von seinem] Gehalt.', deEn: 'He lives on his salary.' },
    { verb: 'träumen', en: 'to dream of', de: 'Ich träume [von einer] Weltreise.', deEn: 'I dream of a trip around the world.' },
    { verb: 'schwärmen', en: 'to rave about', de: 'Sie schwärmt [von ihrem] Urlaub in Italien.', deEn: 'She raves about her holiday in Italy.', avoid: ['für'] },
  ]},
  { prep: 'vor', kasus: 'Dat', hook: 'Gefahr: Angst / Schutz vor etwas', verbs: [
    { verb: 'sich fürchten', en: 'to be afraid of', de: 'Viele Kinder fürchten sich [vor] Hunden.', deEn: 'Many children are afraid of dogs.' },
    { verb: 'warnen', en: 'to warn about', de: 'Die Polizei warnt [vor] Betrügern.', deEn: 'The police are warning about fraudsters.' },
    { verb: 'schützen', en: 'to protect from', de: 'Sonnencreme schützt [vor] Sonnenbrand.', deEn: 'Sun cream protects against sunburn.', avoid: ['gegen'] },
    { verb: 'flüchten', en: 'to flee from', de: 'Die Menschen sind [vor dem] Krieg geflüchtet.', deEn: 'The people fled from the war.' },
  ]},
  { prep: 'zu', kasus: 'Dat', hook: 'zu = immer Dativ (zum / zur)', verbs: [
    { verb: 'gehören', en: 'to be part of / belong to', de: 'Die Schweiz gehört nicht [zur] EU.', deEn: 'Switzerland is not part of the EU.' },
    { verb: 'neigen', en: 'to tend to', de: 'Er neigt [zu] Übertreibungen.', deEn: 'He tends to exaggerate.' },
    { verb: 'sich entschließen', en: 'to decide on', de: 'Ich habe mich [zu einem] Umzug entschlossen.', deEn: "I've decided to move." },
    { verb: 'zählen', en: 'to count among / be one of', de: 'Berlin zählt [zu den] beliebtesten Städten Europas.', deEn: "Berlin is one of Europe's most popular cities." },
  ]},
]

const TWO_WAY = ['an', 'auf', 'in']
const FIXED = { bei: 'Dat', mit: 'Dat', nach: 'Dat', von: 'Dat', vor: 'Dat', zu: 'Dat', für: 'Akk', gegen: 'Akk', um: 'Akk', über: 'Akk' }
const ALL_PREPS = [...TWO_WAY, ...Object.keys(FIXED)]

export const label = (prep, kasus) => `${prep} + ${kasus === 'Akk' ? 'Akk.' : 'Dat.'}`

// Flat list: one item per verb + preposition (sich freuen auf / über are two items)
export const VERB_PREPS = PREP_GROUPS.flatMap(g =>
  g.verbs.map(v => ({
    ...v,
    prep: g.prep,
    kasus: g.kasus,
    answer: label(g.prep, g.kasus),
    id: `${v.verb}_${g.prep}_${g.kasus}`.replace(/[^a-zäöüß]/gi, '_').toLowerCase(),
  }))
)

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// 4 options: the answer, the same preposition with the other case (an/auf/in), and random others.
// Prepositions that are also correct with this verb are never offered as wrong answers.
export function optionsFor(item) {
  const banned = new Set([item.prep, ...(item.avoid || [])])
  const opts = [item.answer]
  if (TWO_WAY.includes(item.prep)) opts.push(label(item.prep, item.kasus === 'Akk' ? 'Dat' : 'Akk'))
  for (const p of shuffle(ALL_PREPS)) {
    if (opts.length >= 4) break
    if (banned.has(p)) continue
    const k = FIXED[p] || (Math.random() < 0.5 ? 'Akk' : 'Dat')
    opts.push(label(p, k))
  }
  return shuffle(opts)
}
