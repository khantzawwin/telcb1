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
    { verb: 'sorgen', en: 'to take care of / to provide', de: 'Die Eltern sorgen [für ihre] Kinder.', deEn: 'The parents take care of their children.', avoid: ['um'] },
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

// Same verb, other preposition → other meaning (also in the daily trainer)
export const AUSNAHMEN = [
  {
    title: 'sich freuen',
    pairs: [
      { verb: 'sich freuen', prep: 'auf', kasus: 'Akk', en: 'to look forward to', when: 'Zukunft – es kommt noch', de: 'Ich freue mich [auf das] Wochenende.', deEn: "I'm looking forward to the weekend." },
      { verb: 'sich freuen', prep: 'über', kasus: 'Akk', en: 'to be happy about', when: 'Gegenwart / Vergangenheit – es ist schon da', de: 'Ich freue mich [über dein] Geschenk.', deEn: "I'm happy about your present." },
    ],
    tip: 'Merke: auf = vorwärts (Zukunft), über = schon da. Briefende: Ich freue mich auf Ihre Antwort.',
  },
  {
    title: 'sorgen / sich sorgen',
    pairs: [
      { verb: 'sorgen', prep: 'für', kasus: 'Akk', en: 'to take care of / to provide', when: 'aktiv etwas tun (ohne sich)', de: 'Die Eltern sorgen [für ihre] Kinder.', deEn: 'The parents take care of their children.' },
      { verb: 'sich sorgen', prep: 'um', kasus: 'Akk', en: 'to worry about', when: 'Angst haben (mit sich)', de: 'Ich sorge mich [um meine] Mutter, sie ist krank.', deEn: "I'm worried about my mother, she's ill." },
    ],
    tip: 'ohne sich = handeln (für), mit sich = Angst (um). = sich Sorgen machen um + Akk.',
  },
  {
    title: 'denken / nachdenken',
    pairs: [
      { verb: 'denken', prep: 'an', kasus: 'Akk', en: 'to think of / to remember', when: 'im Kopf haben, nicht vergessen', de: 'Denk [an den] Termin morgen!', deEn: "Don't forget tomorrow's appointment!" },
      { verb: 'nachdenken', prep: 'über', kasus: 'Akk', en: 'to think about / reflect on', when: 'lange und genau überlegen', de: 'Ich muss [über das] Angebot nachdenken.', deEn: 'I need to think about the offer.' },
    ],
    tip: 'denken an = kurz im Kopf (Ich denke an dich). nachdenken über = gründlich überlegen. ⚠️ nachdenken ist trennbar: Ich denke darüber nach.',
  },
  {
    title: 'Person (bei) oder Sache (für / über)?',
    pairs: [
      { verb: 'sich bedanken', prep: 'bei', kasus: 'Dat', en: 'to thank (a person)', when: 'Person', de: 'Ich bedanke mich [bei Ihnen] …', deEn: 'I thank you …' },
      { verb: 'sich bedanken', prep: 'für', kasus: 'Akk', en: 'to say thank you for (a thing)', when: 'Sache', de: '… [für die] Hilfe.', deEn: '… for the help.' },
      { verb: 'sich beschweren', prep: 'über', kasus: 'Akk', en: 'to complain about', when: 'Sache', de: 'Ich beschwere mich beim Chef [über den] Lärm.', deEn: "I'm complaining to the boss about the noise." },
      { verb: 'sich entschuldigen', prep: 'für', kasus: 'Akk', en: 'to apologise for', when: 'Sache', de: 'Ich entschuldige mich bei dir [für die] Verspätung.', deEn: 'I apologise to you for being late.' },
    ],
    tip: 'Oft beides in einem Satz: bei + Person, für/über + Sache.',
  },
]

const TWO_WAY = ['an', 'auf', 'in']
const FIXED = { bei: 'Dat', mit: 'Dat', nach: 'Dat', von: 'Dat', vor: 'Dat', zu: 'Dat', für: 'Akk', gegen: 'Akk', um: 'Akk', über: 'Akk' }
const ALL_PREPS = [...TWO_WAY, ...Object.keys(FIXED)]

export const label = (prep, kasus) => `${prep} + ${kasus === 'Akk' ? 'Akk.' : 'Dat.'}`

const makeId = (verb, prep, kasus) => `${verb}_${prep}_${kasus}`.replace(/[^a-zäöüß]/gi, '_').toLowerCase()

// Flat list: one item per verb + preposition (sich freuen auf / über are two items)
// group / pos: box number and place in the box, used to mix new verbs across boxes
const WORKSHEET = PREP_GROUPS.flatMap((g, gi) =>
  g.verbs.map((v, pos) => ({ ...v, prep: g.prep, kasus: g.kasus, group: gi, pos, answer: label(g.prep, g.kasus), id: makeId(v.verb, g.prep, g.kasus) }))
)
// New pairs from the Ausnahmen (sich sorgen um, nachdenken über, sich beschweren über, sich entschuldigen für)
const EXTRA_AVOID = { 'sich beschweren': ['bei'], 'sich entschuldigen': ['bei'] }
const EXTRAS = AUSNAHMEN.flatMap(a => a.pairs)
  .filter(p => !WORKSHEET.some(w => w.id === makeId(p.verb, p.prep, p.kasus)))
  .map((p, i) => ({ ...p, avoid: EXTRA_AVOID[p.verb], group: PREP_GROUPS.length + i, pos: 1, answer: label(p.prep, p.kasus), id: makeId(p.verb, p.prep, p.kasus) }))

export const VERB_PREPS = [...WORKSHEET, ...EXTRAS]

// Order for introducing new verbs: 1st verb of every box, then 2nd of every box …
// so one day's new verbs come from different boxes (not 8 × "an").
export const NEW_ORDER = [...VERB_PREPS].sort((a, b) => a.pos - b.pos || a.group - b.group)

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Step 1 options: 4 single prepositions (the answer + 3 others), no case shown,
// so nothing gives the answer away. Step 2 asks Akk. or Dat. separately.
// Prepositions that are also correct with this verb are never offered as wrong answers.
export function optionsFor(item) {
  const banned = new Set([item.prep, ...(item.avoid || [])])
  const others = shuffle(ALL_PREPS.filter(p => !banned.has(p))).slice(0, 3)
  return shuffle([item.prep, ...others])
}
