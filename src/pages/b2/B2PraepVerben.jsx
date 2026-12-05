import { BackToGrammar, ReferenceSection, PracticeHeading } from '../../components/DrillLayout'
import ChoiceDrill, { buildSession } from '../../components/ChoiceDrill'
import { SectionCard, MiniTable, Ex } from '../../components/LearnBlocks'
import VerbPrepTrainer from '../../components/VerbPrepTrainer'
import { PREP_GROUPS, AUSNAHMEN } from '../../utils/verbPrep'

const SESSION_SIZE = 15

export default function B2PraepVerben() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-10 py-8 sm:py-12">
      <BackToGrammar to="/grammar" label="B2 Grammatik" />
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Verben mit festen Präpositionen</h1>
      <p className="text-base text-gray-500 mb-8">Kasus · Fragewörter wo(r)- / Präp. + wen/wem · Pronominaladverbien da(r)-</p>

      <div id="trainer" className="mb-6 scroll-mt-6">
        <VerbPrepTrainer />
      </div>

      <div className="space-y-4 mb-10">
        <ReferenceSection title="So lernst du die 64 Verben (Lernplan)">
          <Lernplan />
        </ReferenceSection>
        <ReferenceSection title="Die 64 Verben in 16 Gruppen (Arbeitsblatt S. 89)" defaultOpen>
          <Gruppen />
        </ReferenceSection>
        <ReferenceSection title="⚠️ Ausnahmen: gleiches Verb, andere Präposition" defaultOpen>
          <Ausnahmen />
        </ReferenceSection>
        <ReferenceSection title="1. Welcher Kasus?">
          <Kasus />
        </ReferenceSection>
        <ReferenceSection title="2. Fragen: Sache oder Person?">
          <Fragen />
        </ReferenceSection>
        <ReferenceSection title="3. Pronominaladverbien: da(r) + Präposition">
          <Pronominal />
        </ReferenceSection>
        <ReferenceSection title="Wichtige Verben (B2 / Geschäft)">
          <Liste />
        </ReferenceSection>
      </div>

      <PracticeHeading />
      <ChoiceDrill
        makeSession={() => buildSession(EXERCISES, SESSION_SIZE)}
        sessionKey="b2_praepverben"
        perfectText="Perfekt — darauf kannst du stolz sein!"
      />
    </div>
  )
}

// ─── Reference ────────────────────────────────────────────────────────────────

function Lernplan() {
  return (
    <div className="space-y-4 text-base text-gray-700">
      <ol className="list-decimal pl-5 space-y-2">
        <li><strong>Every day, 5 minutes: the trainer above.</strong> 8 new verbs a day, so after 8 days you've seen all 64.
          Verbs you get wrong come back <strong>tomorrow</strong>; verbs you get right come back after 1, 4, 10, 25 … days (longer each time). It's on your Home plan every day.</li>
        <li><strong>Learn in groups, not alone.</strong> Remember the hook for each box (below), e.g. <em>auf + Dativ</em> = only the 4 <strong>be-</strong> verbs.</li>
        <li><strong>Always learn the whole chunk</strong>: <em>sich verlassen auf + Akk.</em> → <em>auf meine Kollegin</em>, not just the verb.</li>
        <li><strong>Say the example sentence aloud</strong> after each answer. Hearing yourself helps the pattern stick.</li>
        <li><strong>Use 2–3 in every TELC letter</strong>: <em>Ich beziehe mich auf … · Ich bitte Sie um … · Ich bedanke mich für …</em></li>
      </ol>
      <p className="text-sm text-gray-500">Goal: all 64 marked “sicher” (interval of 3 weeks or more) before the exam.</p>
    </div>
  )
}

function Ausnahmen() {
  return (
    <div className="space-y-4">
      <p className="text-base text-gray-700">
        Some verbs change their <strong>meaning</strong> when the preposition changes. Learn them as pairs.
      </p>
      {AUSNAHMEN.map(a => (
        <div key={a.title} className="rounded-2xl border border-amber-100 bg-amber-50/40 p-4">
          <p className="font-bold text-gray-900 mb-2">{a.title}</p>
          <div className="space-y-3">
            {a.pairs.map(p => (
              <div key={p.verb + p.prep}>
                <p className="text-base">
                  <strong className="text-indigo-700">{p.verb} {p.prep} + {p.kasus === 'Akk' ? 'Akk.' : 'Dat.'}</strong>
                  <span className="text-gray-500"> – {p.en}</span>
                  <span className="text-xs text-amber-700 ml-2">({p.when})</span>
                </p>
                <p className="text-sm text-gray-700 italic">
                  {p.de.split(/\[|\]/).map((part, i) => i % 2 ? <strong key={i} className="not-italic">{part}</strong> : part)}
                  <span className="not-italic text-gray-500"> · {p.deEn}</span>
                </p>
              </div>
            ))}
          </div>
          <p className="text-sm text-amber-800 mt-3">💡 {a.tip}</p>
        </div>
      ))}
    </div>
  )
}

function Gruppen() {
  const ambiguous = new Set(['an', 'auf', 'in'])
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {PREP_GROUPS.map(g => (
        <div key={g.prep + g.kasus} className="rounded-2xl border border-gray-100 bg-white p-4">
          <p className="font-bold text-indigo-700">
            {g.prep} + {g.kasus === 'Akk' ? 'Akkusativ' : 'Dativ'}
            {ambiguous.has(g.prep) && <span className="ml-2 text-xs font-semibold text-amber-600">⚠️ Wechsel</span>}
          </p>
          <p className="text-xs text-gray-500 mb-2">{g.hook}</p>
          <ul className="text-sm text-gray-800 space-y-0.5">
            {g.verbs.map(v => (
              <li key={v.verb}><strong>{v.verb}</strong> <span className="text-gray-500">– {v.en}</span></li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

function Kasus() {
  return (
    <div className="space-y-6">
      <MiniTable
        head={['Kasus', 'Präpositionen', 'Beispiel']}
        rows={[
          ['Dativ', 'mit, bei, zu, von, nach, vor, aus', 'Ich habe Angst vor dem Fliegen.'],
          ['Akkusativ', 'über, für, um, gegen, auf (fast immer)', 'Ich warte auf den Bus.'],
          ['beides – lernen!', 'an, in', 'denken an + Akk. · teilnehmen an + Dat.'],
        ]}
      />
      <SectionCard title="Stolperfallen">
        <Ex de="Ich bestehe auf einer Antwort. (auf + Dativ!)" en="I insist on an answer." />
        <Ex de="Ich denke an dich. (an + Akk.) – Ich nehme an dem Kurs teil. (an + Dat.)" en="I'm thinking of you. – I'm taking part in the course." />
        <Ex de="Ich habe Angst vor dem Hund. (vor + Dat.)" en="I'm afraid of the dog." />
        <p className="text-sm text-gray-500 mt-2">
          With fixed prepositions the case does <strong>not</strong> depend on Wo?/Wohin?. Learn every verb with its
          preposition <strong>and</strong> case: <em>sich interessieren für + Akk.</em>
        </p>
      </SectionCard>
    </div>
  )
}

function Fragen() {
  return (
    <div className="space-y-6">
      <MiniTable
        head={['', 'Sache', 'Person']}
        rows={[
          ['Form', 'wo + Präposition (wo + r vor Vokal)', 'Präposition + wen (Akk.) / wem (Dat.)'],
          ['warten auf', 'Worauf wartest du?', 'Auf wen wartest du?'],
          ['sprechen über', 'Worüber sprecht ihr?', 'Über wen sprecht ihr?'],
          ['sich kümmern um', 'Worum kümmerst du dich?', 'Um wen kümmerst du dich?'],
          ['träumen von', 'Wovon träumst du?', 'Von wem träumst du?'],
          ['sprechen mit', 'Womit …? (selten)', 'Mit wem sprichst du?'],
        ]}
      />
      <SectionCard title="wo- oder wor-?">
        <p className="text-base text-gray-700">
          Preposition starts with a <strong>vowel</strong> → add <strong>r</strong>: <em>wor-an, wor-auf, wor-über,
          wor-um, wor-in</em>. Starts with a consonant → no r: <em>wo-mit, wo-bei, wo-zu, wo-von, wo-für, wo-nach</em>.
        </p>
        <p className="text-sm text-gray-500 mt-2">⚠️ Only for things. For people, never <em>womit</em>: <em>Mit wem</em> hast du telefoniert?</p>
      </SectionCard>
    </div>
  )
}

function Pronominal() {
  return (
    <div className="space-y-6">
      <SectionCard title="da + Präposition (dar- vor Vokal)" formula="damit, dabei, dazu, davon, dafür · daran, darauf, darüber, darum">
        <p className="text-base text-gray-700 mb-3"><strong>Funktion 1:</strong> replaces a <strong>thing</strong> that was already mentioned.</p>
        <Ex de="Ich habe Angst vor dem Fliegen, und du? – Ich habe auch Angst davor." en="I'm afraid of flying, and you? – I'm afraid of it too." />
        <Ex de="Hast du an den Termin gedacht? – Ja, ich habe daran gedacht." en="Did you remember the appointment? – Yes, I remembered it." />
        <p className="text-base text-gray-700 mt-5 mb-3"><strong>Funktion 2:</strong> points <strong>forward</strong> to a following dass-clause or zu-infinitive.</p>
        <Ex de="Denk daran, deinen Regenschirm mitzunehmen." en="Remember to take your umbrella." />
        <Ex de="Wir freuen uns darauf, dass Sie uns auf der Messe besuchen." en="We're looking forward to you visiting us at the fair." />
        <Ex de="Das Problem lag darin, dass die neue Software viele Fehler hatte." en="The problem was that the new software had many errors." />
        <p className="text-sm text-gray-500 mt-2">
          ⚠️ For <strong>people</strong> use preposition + pronoun, not da-: <em>Ich denke an meine Mutter. → Ich denke an
          <strong> sie</strong></em> (✗ daran).
        </p>
      </SectionCard>
    </div>
  )
}

function Liste() {
  return (
    <MiniTable
      head={['Verb', 'Präp. + Kasus', 'Beispiel']}
      rows={[
        ['sich beschweren', 'über + Akk.', 'Der Kunde beschwert sich über die Verspätung.'],
        ['sich entschuldigen', 'für + Akk.', 'Wir entschuldigen uns für die Unannehmlichkeiten.'],
        ['führen', 'zu + Dat.', 'Das führte zu einer Verzögerung.'],
        ['beauftragen', 'mit + Dat.', 'Wir beauftragen eine Firma mit der Reinigung.'],
        ['teilnehmen', 'an + Dat.', 'Wir nehmen an der Messe teil.'],
        ['sich freuen', 'auf + Akk. (Zukunft)', 'Ich freue mich auf Ihre Antwort.'],
        ['sich freuen', 'über + Akk. (jetzt/vorbei)', 'Ich habe mich über das Geschenk gefreut.'],
        ['sich kümmern', 'um + Akk.', 'Wir kümmern uns um Ihre Reklamation.'],
        ['beitragen', 'zu + Dat.', 'Recycling trägt zum Umweltschutz bei.'],
        ['bestehen', 'auf + Dat.', 'Der Kunde besteht auf einer Rückerstattung.'],
        ['sich erkundigen', 'nach + Dat.', 'Ich erkundige mich nach dem Liefertermin.'],
        ['liegen', 'an + Dat.', 'Die Verspätung lag an einem Softwarefehler.'],
      ]}
    />
  )
}

// ─── Practice ─────────────────────────────────────────────────────────────────

const EXERCISES = [
  { id: 'pv1', usage: 'Frage Sache', question: '___ wartest du? – Auf den Bus.', options: ['Worauf', 'Auf wen', 'Wofür', 'Darauf'], answer: 'Worauf', explanation: 'Thing + auf (vowel) → wo + r + auf = worauf.' },
  { id: 'pv2', usage: 'Frage Person', question: '___ wartest du? – Auf meinen Bruder.', options: ['Auf wen', 'Worauf', 'Auf wem', 'Wen'], answer: 'Auf wen', explanation: 'Person + auf (Akk.) → auf wen.' },
  { id: 'pv3', usage: 'Frage Person', question: '___ hast du telefoniert? – Mit meiner Chefin.', options: ['Mit wem', 'Womit', 'Mit wen', 'Damit'], answer: 'Mit wem', explanation: 'Person + mit (Dat.) → mit wem.' },
  { id: 'pv4', usage: 'Frage Sache', question: '___ sprecht ihr? – Über die neue Messe.', options: ['Worüber', 'Woüber', 'Über wen', 'Darüber'], answer: 'Worüber', explanation: 'über starts with a vowel → worüber.' },
  { id: 'pv5', usage: 'Frage Sache', question: '___ interessierst du dich? – Für Fußball.', options: ['Wofür', 'Worfür', 'Für wen', 'Dafür'], answer: 'Wofür', explanation: 'für starts with a consonant → wofür (no r).' },
  { id: 'pv6', usage: 'Frage Sache', question: '___ träumst du? – Von einem Haus am Meer.', options: ['Wovon', 'Von wem', 'Worvon', 'Davon'], answer: 'Wovon', explanation: 'Thing + von → wovon.' },
  { id: 'pv7', usage: 'Pronominaladverb', question: 'Ich habe Angst vor dem Fliegen, und du? – Ich habe auch Angst ___.', options: ['davor', 'vor ihm', 'darvor', 'wovor'], answer: 'davor', explanation: 'Replaces a thing (das Fliegen) → da + vor = davor.' },
  { id: 'pv8', usage: 'Pronominaladverb', question: 'Hast du an den Termin gedacht? – Ja, ich habe ___ gedacht.', options: ['daran', 'an ihn', 'darauf', 'woran'], answer: 'daran', explanation: 'Thing → da + r + an = daran.' },
  { id: 'pv9', usage: 'Person', question: 'Denkst du oft an deine Oma? – Ja, ich denke oft ___.', options: ['an sie', 'daran', 'an ihr', 'woran'], answer: 'an sie', explanation: 'Person → preposition + pronoun (an + Akk. → an sie). No da- for people.' },
  { id: 'pv10', usage: 'Verweis Nebensatz', question: 'Denk ___, deinen Regenschirm mitzunehmen.', options: ['daran', 'darauf', 'dafür', 'davon'], answer: 'daran', explanation: 'denken an → daran, pointing to the zu-infinitive.' },
  { id: 'pv11', usage: 'Verweis Nebensatz', question: 'Wir freuen uns ___, dass Sie uns auf der Messe besuchen.', options: ['darauf', 'daran', 'davon', 'dazu'], answer: 'darauf', explanation: 'sich freuen auf (future) → darauf, dass …' },
  { id: 'pv12', usage: 'Verweis Nebensatz', question: 'Das Problem lag ___, dass die Software viele Fehler hatte.', options: ['darin', 'daran', 'darauf', 'dabei'], answer: 'darin', explanation: 'Das Problem liegt darin, dass … = the problem is that …' },
  { id: 'pv13', usage: 'Kasus', question: 'Ich habe Angst vor ___ Hund.', options: ['dem', 'den', 'der', 'das'], answer: 'dem', explanation: 'Angst haben vor + Dativ → vor dem Hund.' },
  { id: 'pv14', usage: 'Kasus', question: 'Der Kunde beschwert sich über ___ Verspätung.', options: ['die', 'der', 'den', 'dem'], answer: 'die', explanation: 'sich beschweren über + Akkusativ → über die Verspätung.' },
  { id: 'pv15', usage: 'Kasus', question: 'Wir nehmen an ___ Messe in Frankfurt teil.', options: ['der', 'die', 'den', 'das'], answer: 'der', explanation: 'teilnehmen an + Dativ → an der Messe.' },
  { id: 'pv16', usage: 'Kasus', question: 'Der Kunde besteht auf ___ Rückerstattung.', options: ['einer', 'eine', 'einen', 'einem'], answer: 'einer', explanation: 'bestehen auf + Dativ (exception!) → auf einer Rückerstattung.' },
  { id: 'pv17', usage: 'Präposition', question: 'Die Software-Fehler führten ___ einer Verzögerung.', options: ['zu', 'an', 'für', 'auf'], answer: 'zu', explanation: 'führen zu + Dativ.' },
  { id: 'pv18', usage: 'Präposition', question: 'Wir entschuldigen uns ___ die Unannehmlichkeiten.', options: ['für', 'über', 'um', 'bei'], answer: 'für', explanation: 'sich entschuldigen für + Akk. (bei + Dat. = to whom).' },
  { id: 'pv19', usage: 'Präposition', question: 'Wir haben eine Firma ___ der Reinigung der Büros beauftragt.', options: ['mit', 'zu', 'für', 'an'], answer: 'mit', explanation: 'jemanden mit + Dat. beauftragen.' },
  { id: 'pv20', usage: 'freuen auf/über', question: 'Ich freue mich schon ___ den Urlaub nächste Woche.', options: ['auf', 'über', 'an', 'für'], answer: 'auf', explanation: 'Future → sich freuen auf. Present/past → sich freuen über.' },
  { id: 'pv22', usage: 'Ausnahme freuen', question: 'Ich freue mich schon ___ deinen Besuch nächsten Monat!', options: ['auf', 'über', 'an', 'für'], answer: 'auf', explanation: 'Future (nächsten Monat) → sich freuen auf.' },
  { id: 'pv23', usage: 'Ausnahme freuen', question: 'Vielen Dank für die Blumen – ich habe mich sehr ___ gefreut!', options: ['darüber', 'darauf', 'daran', 'dafür'], answer: 'darüber', explanation: 'Already received (past) → sich freuen über → darüber.' },
  { id: 'pv24', usage: 'Ausnahme sorgen', question: 'Ich mache mir Sorgen. Ich sorge mich ___ meinen Sohn.', options: ['um', 'für', 'über', 'an'], answer: 'um', explanation: 'sich sorgen (with sich) = to worry → um + Akk.' },
  { id: 'pv25', usage: 'Ausnahme sorgen', question: 'Der Hausmeister sorgt ___ Ordnung im Haus.', options: ['für', 'um', 'über', 'mit'], answer: 'für', explanation: 'sorgen (without sich) = to take care of / provide → für + Akk.' },
  { id: 'pv26', usage: 'Ausnahme denken', question: 'Ich muss noch ___ Ihr Angebot nachdenken.', options: ['über', 'an', 'auf', 'von'], answer: 'über', explanation: 'nachdenken über + Akk. = to think carefully about.' },
  { id: 'pv27', usage: 'Ausnahme denken', question: 'Vergiss es nicht! Denk ___ den Termin morgen.', options: ['an', 'über', 'auf', 'um'], answer: 'an', explanation: 'denken an + Akk. = to remember / have in mind.' },
  { id: 'pv28', usage: 'Ausnahme denken', question: 'Das ist eine schwierige Frage. Ich denke ___ nach.', options: ['darüber', 'daran', 'darauf', 'davon'], answer: 'darüber', explanation: 'nachdenken über → darüber nachdenken (nach goes to the end).' },
  { id: 'pv29', usage: 'Person / Sache', question: 'Ich beschwere mich beim Vermieter ___ den Lärm.', options: ['über', 'bei', 'für', 'um'], answer: 'über', explanation: 'sich beschweren bei + Person, über + Sache.' },
  { id: 'pv21', usage: 'Frage Sache', question: '___ kümmerst du dich? – Um die Reklamation.', options: ['Worum', 'Woum', 'Um wen', 'Darum'], answer: 'Worum', explanation: 'um starts with a vowel → worum.' },
]
