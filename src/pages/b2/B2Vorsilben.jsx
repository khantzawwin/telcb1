import { BackToGrammar, ReferenceSection, PracticeHeading } from '../../components/DrillLayout'
import ChoiceDrill, { buildSession } from '../../components/ChoiceDrill'
import { SectionCard, MiniTable, Ex } from '../../components/LearnBlocks'

const SESSION_SIZE = 15

export default function B2Vorsilben() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-10 py-8 sm:py-12">
      <BackToGrammar to="/grammar" label="B2 Grammatik" />
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Vorsilben ver- und zer-</h1>
      <p className="text-base text-gray-500 mb-8">Die Bedeutung der Vorsilben · etwas falsch machen · Adjektiv + machen · kaputt machen</p>

      <div className="space-y-4 mb-10">
        <ReferenceSection title="Überblick" defaultOpen>
          <Overview />
        </ReferenceSection>
        <ReferenceSection title="1a. ver- = etwas falsch machen">
          <VerFalsch />
        </ReferenceSection>
        <ReferenceSection title="1b. ver- + Adjektiv = … machen">
          <VerAdjektiv />
        </ReferenceSection>
        <ReferenceSection title="2. zer- = kaputt machen (destruktiv)">
          <Zer />
        </ReferenceSection>
      </div>

      <PracticeHeading />
      <ChoiceDrill
        makeSession={() => buildSession(EXERCISES, SESSION_SIZE)}
        sessionKey="b2_vorsilben"
        perfectText="Perfekt — du hast dich kein einziges Mal vertan!"
      />
    </div>
  )
}

// ─── Reference ────────────────────────────────────────────────────────────────

function Overview() {
  return (
    <div className="space-y-6">
      <div className="bg-indigo-50 border border-indigo-100 rounded-3xl p-5 sm:p-6">
        <p className="text-base text-gray-700 leading-relaxed">
          <strong>ver-</strong> and <strong>zer-</strong> are <strong>inseparable</strong> prefixes: no <em>ge-</em> in the
          Partizip II (<em>verschüttet, zerbrochen</em>) and the prefix never moves to the end
          (<em>Ich <strong>zerreiße</strong> den Brief.</em>). Knowing the prefix often tells you the meaning of a new verb.
        </p>
      </div>
      <MiniTable
        head={['Vorsilbe', 'Bedeutung', 'Beispiele']}
        rows={[
          ['ver- (a)', 'etwas falsch machen', 'sich verspäten, versalzen, sich verfahren, sich versprechen'],
          ['ver- (b)', 'Adjektiv + machen', 'verschönern, vergrößern, verbessern, verstärken'],
          ['zer-', 'kaputt machen, in Stücke', 'zerstören, zerreißen, zerbrechen, zerkratzen'],
        ]}
      />
    </div>
  )
}

function VerFalsch() {
  return (
    <div className="space-y-6">
      <SectionCard title="ver- = falsch / zu viel / aus Versehen">
        <MiniTable
          head={['Verb', 'Bedeutung']}
          rows={[
            ['sich verspäten', 'zu spät kommen'],
            ['versalzen', 'zu viel Salz benutzen'],
            ['sich verfahren', 'falsch fahren (mit Auto/Fahrrad)'],
            ['sich verlaufen', 'falsch gehen (zu Fuß)'],
            ['sich versprechen', 'etwas falsch sagen'],
            ['sich vertippen', 'falsch tippen'],
            ['sich verrechnen', 'falsch rechnen'],
            ['sich verhören', 'falsch hören'],
            ['verwechseln', 'zwei Dinge falsch zuordnen'],
            ['verschütten', 'Flüssigkeit aus Versehen ausgießen'],
            ['verschwenden', 'zu viel / unnötig verbrauchen'],
            ['vergessen', 'nicht mehr daran denken'],
          ]}
        />
        <Ex de="Entschuldigung, ich habe mich versprochen – ich meinte Dienstag." en="Sorry, I misspoke – I meant Tuesday." />
        <Ex de="Ohne Navi habe ich mich verfahren." en="Without satnav I got lost." />
        <Ex de="Ich habe Kaffee auf die Tastatur verschüttet." en="I spilled coffee on the keyboard." />
        <p className="text-sm text-gray-500 mt-2">
          ⚠️ Many are <strong>reflexive</strong>: <em>sich verspäten, sich verfahren, sich versprechen, sich vertippen</em>.
          Without <em>sich</em>, <em>versprechen</em> means <strong>to promise</strong>:
          <em> Ich verspreche dir, pünktlich zu sein.</em>
        </p>
      </SectionCard>
    </div>
  )
}

function VerAdjektiv() {
  return (
    <div className="space-y-6">
      <SectionCard title="ver- + Adjektiv (oft Komparativ) + -n/-ern" formula="schöner machen → verschönern">
        <MiniTable
          head={['Adjektiv', 'Verb', 'Bedeutung']}
          rows={[
            ['schön(er)', 'verschönern', 'schöner machen'],
            ['groß / größer', 'vergrößern', 'größer machen'],
            ['klein(er)', 'verkleinern', 'kleiner machen'],
            ['besser', 'verbessern', 'besser machen'],
            ['schlimm(er)', 'verschlimmern', 'schlimmer machen'],
            ['stark / stärker', 'verstärken', 'stärker machen'],
            ['länger', 'verlängern', 'länger machen'],
            ['kürzer', 'verkürzen', 'kürzer machen'],
            ['einfach', 'vereinfachen', 'einfacher machen'],
          ]}
        />
        <Ex de="Die Firma will ihr Lager vergrößern." en="The company wants to expand its warehouse." />
        <Ex de="Die neue Software hat das Problem nur verschlimmert." en="The new software only made the problem worse." />
        <Ex de="Kann ich meinen Vertrag verlängern?" en="Can I extend my contract?" />
      </SectionCard>
    </div>
  )
}

function Zer() {
  return (
    <div className="space-y-6">
      <SectionCard title="zer- = destruktiv, kaputt, in Stücke">
        <MiniTable
          head={['Verb', 'Bedeutung', 'Perfekt']}
          rows={[
            ['zerstören', 'ganz kaputt machen', 'hat zerstört'],
            ['zerreißen', 'reißen, bis es kaputt ist (Papier, Stoff)', 'hat zerrissen'],
            ['zerschneiden', 'in Stücke schneiden', 'hat zerschnitten'],
            ['zerbrechen', 'in Stücke brechen (Glas)', 'hat / ist zerbrochen'],
            ['zerkratzen', 'Kratzer machen (Metall, Auto, Display)', 'hat zerkratzt'],
            ['zertreten', 'mit dem Fuß kaputt machen', 'hat zertreten'],
            ['zerdrücken', 'durch Drücken kaputt machen', 'hat zerdrückt'],
          ]}
        />
        <Ex de="Er hat den Brief wütend zerrissen." en="He angrily tore up the letter." />
        <Ex de="Ich habe das Glas zerbrochen. / Das Glas ist zerbrochen." en="I broke the glass. / The glass broke." />
        <Ex de="Jemand hat mein Auto zerkratzt." en="Someone has scratched my car." />
        <p className="text-sm text-gray-500 mt-2">
          ⚠️ <em>zerbrechen</em>, not <em>verbrechen</em>: <em>das Verbrechen</em> = crime.
          <em> zerbrechen</em> takes <strong>hat</strong> when someone breaks something, and <strong>ist</strong> when
          it breaks by itself.
        </p>
      </SectionCard>
    </div>
  )
}

// ─── Practice ─────────────────────────────────────────────────────────────────

const EXERCISES = [
  { id: 'vs1', usage: 'ver- falsch', question: 'Die Suppe schmeckt furchtbar – der Koch hat sie ___.', options: ['versalzen', 'zersalzen', 'gesalzt', 'vergrößert'], answer: 'versalzen', explanation: 'Too much salt = versalzen (ver- = do wrongly).' },
  { id: 'vs2', usage: 'ver- falsch', question: 'Ohne Navi habe ich mich in der Stadt ___.', options: ['verfahren', 'zerfahren', 'gefahren', 'verlaufen'], answer: 'verfahren', explanation: 'By car → sich verfahren. On foot → sich verlaufen.' },
  { id: 'vs3', usage: 'ver- falsch', question: 'Ich bin zu Fuß unterwegs und habe mich ___.', options: ['verlaufen', 'verfahren', 'zerlaufen', 'versprochen'], answer: 'verlaufen', explanation: 'On foot → sich verlaufen.' },
  { id: 'vs4', usage: 'ver- falsch', question: 'Entschuldigung, ich habe mich ___ – ich meinte Dienstag, nicht Donnerstag.', options: ['versprochen', 'vertippt', 'verrechnet', 'zerbrochen'], answer: 'versprochen', explanation: 'Said something wrong → sich versprechen.' },
  { id: 'vs5', usage: 'ver- falsch', question: 'Die E-Mail kam zurück – ich habe mich bei der Adresse ___.', options: ['vertippt', 'versprochen', 'verhört', 'verschüttet'], answer: 'vertippt', explanation: 'Typed wrongly → sich vertippen.' },
  { id: 'vs6', usage: 'ver- falsch', question: 'Oh nein, ich habe Kaffee auf die Tastatur ___!', options: ['verschüttet', 'zerschüttet', 'verschwendet', 'zerdrückt'], answer: 'verschüttet', explanation: 'Spilled a liquid → verschütten.' },
  { id: 'vs7', usage: 'versprechen', question: 'Welcher Satz bedeutet „to promise“?', options: ['Ich verspreche dir, pünktlich zu sein.', 'Ich habe mich versprochen.', 'Ich verspreche mich oft.', 'Er hat sich beim Vortrag versprochen.'], answer: 'Ich verspreche dir, pünktlich zu sein.', explanation: 'versprechen (without sich) = to promise; sich versprechen = to misspeak.' },
  { id: 'vs8', usage: 'ver- + Adjektiv', question: 'Die Firma will ihr Lager größer machen. → Sie will es ___.', options: ['vergrößern', 'zergrößern', 'größern', 'verstärken'], answer: 'vergrößern', explanation: 'größer machen = vergrößern.' },
  { id: 'vs9', usage: 'ver- + Adjektiv', question: 'Die neue Software hat das Problem schlimmer gemacht. → Sie hat es ___.', options: ['verschlimmert', 'verbessert', 'zerschlimmert', 'verkleinert'], answer: 'verschlimmert', explanation: 'schlimmer machen = verschlimmern.' },
  { id: 'vs10', usage: 'ver- + Adjektiv', question: 'Mit Pflanzen kann man das Büro schöner machen. → … das Büro ___.', options: ['verschönern', 'verschonen', 'schönen', 'zerschönern'], answer: 'verschönern', explanation: 'schöner machen = verschönern (⚠️ verschonen = to spare).' },
  { id: 'vs11', usage: 'ver- + Adjektiv', question: 'Wir machen unser Team stärker. → Wir ___ unser Team.', options: ['verstärken', 'zerstärken', 'vergrößern', 'verschönern'], answer: 'verstärken', explanation: 'stärker machen = verstärken.' },
  { id: 'vs12', usage: 'ver- + Adjektiv', question: 'Kann ich meinen Vertrag um ein Jahr ___?', options: ['verlängern', 'verkürzen', 'zerlängern', 'verlangen'], answer: 'verlängern', explanation: 'länger machen = verlängern (⚠️ verlangen = to demand).' },
  { id: 'vs13', usage: 'zer-', question: 'Er war so wütend, dass er den Brief ___ hat.', options: ['zerrissen', 'verrissen', 'gerissen', 'zerreißt'], answer: 'zerrissen', explanation: 'Tear paper to pieces → zerreißen, Perfekt: hat zerrissen.' },
  { id: 'vs14', usage: 'zer-', question: 'Ich habe das Glas ___.', options: ['zerbrochen', 'verbrochen', 'zerbricht', 'zerbrechen'], answer: 'zerbrochen', explanation: 'zerbrechen = break into pieces. verbrechen → das Verbrechen (crime)!' },
  { id: 'vs15', usage: 'zer-', question: 'Jemand hat mit einem Schlüssel mein Auto ___.', options: ['zerkratzt', 'zerkratzen', 'zerkratzte', 'verschüttet'], answer: 'zerkratzt', explanation: 'Scratches on metal → zerkratzen.' },
  { id: 'vs16', usage: 'zer-', question: 'Der Krieg hat die ganze Stadt ___.', options: ['zerstört', 'verstört', 'gestört', 'verstärkt'], answer: 'zerstört', explanation: 'Destroy completely → zerstören.' },
  { id: 'vs17', usage: 'zer- hat/ist', question: 'Die Vase ist vom Tisch gefallen und ___ zerbrochen.', options: ['ist', 'hat', 'wird', 'wurde'], answer: 'ist', explanation: 'It broke by itself (no object) → ist zerbrochen.' },
  { id: 'vs18', usage: 'Partizip II', question: 'Perfekt von „verschütten“: Ich habe Wasser ___.', options: ['verschüttet', 'geverschüttet', 'verschütten', 'verschüttelt'], answer: 'verschüttet', explanation: 'ver- is inseparable → no ge-: verschüttet.' },
  { id: 'vs19', usage: 'ver- oder zer-?', question: 'Er hat das Papier in kleine Stücke ___.', options: ['zerschnitten', 'verschnitten', 'zerschneidet', 'verschönert'], answer: 'zerschnitten', explanation: 'In Stücke = zer-: zerschneiden.' },
  { id: 'vs20', usage: 'ver- oder zer-?', question: 'Ich habe mich ___ – das Ergebnis ist 120, nicht 102.', options: ['verrechnet', 'zerrechnet', 'vertippt', 'verhört'], answer: 'verrechnet', explanation: 'Calculated wrongly → sich verrechnen.' },
]
