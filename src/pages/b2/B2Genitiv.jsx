import { BackToGrammar, ReferenceSection, PracticeHeading } from '../../components/DrillLayout'
import ChoiceDrill, { buildSession } from '../../components/ChoiceDrill'
import { SectionCard, MiniTable, Ex } from '../../components/LearnBlocks'

const SESSION_SIZE = 15

export default function B2Genitiv() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-10 py-8 sm:py-12">
      <BackToGrammar to="/grammar" label="B2 Grammatik" />
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Präpositionen mit Genitiv</h1>
      <p className="text-base text-gray-500 mb-8">Formelle Sprache · laut · während · wegen · trotz · statt · dank · angesichts · anlässlich · mangels · innerhalb · infolge · bezüglich</p>

      <div className="space-y-4 mb-10">
        <ReferenceSection title="Überblick" defaultOpen>
          <Overview />
        </ReferenceSection>
        <ReferenceSection title="Genitiv-Formen (Wiederholung)">
          <Formen />
        </ReferenceSection>
        <ReferenceSection title="1. Grund: wegen · dank · infolge · angesichts · mangels · anlässlich">
          <Grund />
        </ReferenceSection>
        <ReferenceSection title="2. Gegengrund: trotz">
          <Gegengrund />
        </ReferenceSection>
        <ReferenceSection title="3. Zeit & Ort: während · innerhalb · außerhalb">
          <ZeitOrt />
        </ReferenceSection>
        <ReferenceSection title="4. (an)statt · laut · bezüglich">
          <Andere />
        </ReferenceSection>
        <ReferenceSection title="5. Genitiv oder Dativ?">
          <GenitivOderDativ />
        </ReferenceSection>
      </div>

      <PracticeHeading />
      <ChoiceDrill
        makeSession={() => buildSession(EXERCISES, SESSION_SIZE)}
        sessionKey="b2_genitiv"
        perfectText="Perfekt — trotz aller Schwierigkeiten alles richtig!"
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
          These prepositions take the <strong>Genitiv</strong>. They are mostly used in <strong>formal language</strong>:
          letters from authorities, business letters, news and reports (<em>Briefe von Behörden, Geschäftsbriefe …</em>).
          In everyday speech, some are also used with the dative (<em>wegen dem Stau</em>). In TELC Schreiben and
          Sprachbausteine, use the <strong>Genitiv</strong>.
        </p>
      </div>
      <MiniTable
        head={['Präposition', 'Bedeutung', 'Beispiel']}
        rows={[
          ['laut', 'nach, zufolge (Quelle)', <><strong>Laut</strong> einer Studie …</>],
          ['während', 'Zeitraum', <><strong>Während</strong> des Unterrichts …</>],
          ['wegen', 'aufgrund (Grund)', <><strong>Wegen</strong> des Staus …</>],
          ['trotz', 'Einschränkung (wie obwohl)', <><strong>Trotz</strong> des schlechten Wetters …</>],
          ['(an)statt', 'anstelle', <><strong>Anstatt</strong> der Stiefel …</>],
          ['dank', 'wegen + positive Folge', <><strong>Dank</strong> meiner Erfahrungen …</>],
          ['angesichts', 'weil man etwas vor Augen hat', <><strong>Angesichts</strong> der langen Schlange …</>],
          ['anlässlich', 'wegen, oft bei einer Feier', <><strong>Anlässlich</strong> seines Geburtstages …</>],
          ['mangels', 'weil etwas fehlt', <><strong>Mangels</strong> gültiger Beweise …</>],
          ['innerhalb', 'Ort oder Zeit (in)', <><strong>Innerhalb</strong> einer Woche …</>],
          ['außerhalb', 'Ort oder Zeit (nicht in)', <><strong>Außerhalb</strong> der Sprechzeiten …</>],
          ['infolge', 'wegen (Folge, meist Vergangenheit)', <><strong>Infolge</strong> des Sturmes …</>],
          ['bezüglich', 'Referenz (in Bezug auf)', <><strong>Bezüglich</strong> Ihrer E-Mail …</>],
        ]}
      />
    </div>
  )
}

function Formen() {
  return (
    <div className="space-y-6">
      <SectionCard title="Artikel im Genitiv" formula="des / eines + Nomen-(e)s (m, n) · der / einer (f, Plural)">
        <MiniTable
          head={['', 'maskulin', 'neutral', 'feminin', 'Plural']}
          rows={[
            ['bestimmt', 'des Staus', 'des Wetters', 'der Schlange', 'der Preise'],
            ['unbestimmt', 'eines Sturms', 'eines Kindes', 'einer Studie', '—'],
            ['Possessiv', 'meines Urlaubs', 'seines Geburtstags', 'meiner Erfahrung', 'meiner Erfahrungen'],
            ['+ Adjektiv', 'des starken Regens', 'des schlechten Wetters', 'der langen Schlange', 'gültiger Beweise'],
          ]}
        />
        <p className="text-sm text-gray-500 mt-2">
          Masculine and neuter nouns add <strong>-s</strong> or <strong>-es</strong>: <em>des Unterrichts, des Sturm(e)s,
          des Geburtstag(e)s</em>. n-Deklination nouns add <strong>-(e)n</strong>: <em>des Kunden, des Kollegen</em>.
          After an article, the adjective ends in <strong>-en</strong>. In the plural without an article, it ends in
          <strong> -er</strong>: <em>mangels gültiger Beweise</em>.
        </p>
      </SectionCard>
    </div>
  )
}

function Grund() {
  return (
    <div className="space-y-6">
      <SectionCard num="1" title="wegen = aufgrund" formula="weil + Satz → wegen + Nomen im Genitiv">
        <Ex de="Wegen des Staus bin ich zu spät gekommen." en="I was late because of the traffic jam." />
        <Ex de="Aufgrund der hohen Preise kaufen viele Menschen weniger." en="Due to the high prices, many people are buying less." />
        <p className="text-sm text-gray-500 mt-2">
          More on <em>weil · da · wegen · aufgrund</em>: see <strong>Kausale Satzverbindungen</strong>.
        </p>
      </SectionCard>
      <SectionCard num="2" title="dank = wegen + positive Folge">
        <Ex de="Dank meiner Erfahrungen konnte ich einen guten Job finden." en="Thanks to my experience, I was able to find a good job." />
        <Ex de="Dank der schnellen Hilfe wurde niemand verletzt." en="Thanks to the quick help, nobody was hurt." />
        <p className="text-sm text-gray-500 mt-2">
          ⚠️ Only for <strong>good</strong> results. For a bad result use <em>wegen</em> or <em>infolge</em>:
          <em> Wegen des Regens ist das Konzert ausgefallen.</em>
        </p>
      </SectionCard>
      <SectionCard num="3" title="infolge = wegen (Folge eines Ereignisses)">
        <Ex de="Infolge des Sturmes waren einige Dächer zerstört." en="As a result of the storm, some roofs were destroyed." />
        <p className="text-sm text-gray-500 mt-2">The event (the storm) has usually already happened.</p>
      </SectionCard>
      <SectionCard num="4" title="angesichts = weil man etwas vor Augen hat">
        <Ex de="Angesichts der langen Schlange an der Kasse sind wir wieder gegangen." en="In view of the long queue at the checkout, we left again." />
        <p className="text-sm text-gray-500 mt-2">
          Useful in writing: <em>angesichts der Tatsache, dass …</em> = in view of the fact that …
        </p>
      </SectionCard>
      <SectionCard num="5" title="mangels = weil etwas fehlt">
        <Ex de="Mangels gültiger Beweise bekam der Täter keine Strafe." en="For lack of valid evidence, the offender was not punished." />
        <p className="text-sm text-gray-500 mt-2">
          From <em>der Mangel an + Dat.</em> = lack of. A plural noun without an adjective takes the dative:
          <em> mangels Beweisen</em>.
        </p>
      </SectionCard>
      <SectionCard num="6" title="anlässlich = wegen (oft bei einer Feier)">
        <Ex de="Anlässlich seines Geburtstages wurde eine große Feier veranstaltet." en="A big party was held on the occasion of his birthday." />
      </SectionCard>
    </div>
  )
}

function Gegengrund() {
  return (
    <div className="space-y-6">
      <SectionCard title="trotz = Einschränkung, unerwartete Folge" formula="obwohl + Satz → trotz + Nomen im Genitiv">
        <Ex de="Trotz des schlechten Wetters gehst du spazieren." en="Despite the bad weather, you're going for a walk." />
        <MiniTable
          head={['obwohl + Nebensatz', 'trotz + Genitiv']}
          rows={[
            ['obwohl es regnet', 'trotz des Regens'],
            ['obwohl er krank war', 'trotz seiner Krankheit'],
            ['obwohl die Preise hoch sind', 'trotz der hohen Preise'],
          ]}
        />
        <p className="text-sm text-gray-500 mt-2">
          Very formal, same meaning: <em>ungeachtet</em> + Genitiv (<em>Ungeachtet des Sturms gehe ich segeln.</em>).
          Fixed expression with the dative: <em>trotz allem</em> = in spite of everything.
        </p>
      </SectionCard>
    </div>
  )
}

function ZeitOrt() {
  return (
    <div className="space-y-6">
      <SectionCard num="1" title="während = Zeitraum">
        <Ex de="Während des Unterrichts lernen wir viele Präpositionen." en="During the lesson we learn a lot of prepositions." />
      </SectionCard>
      <SectionCard num="2" title="innerhalb / außerhalb = Ort oder Zeit">
        <Ex de="Innerhalb einer Woche müssen wir das Projekt abschließen." en="We have to finish the project within a week." />
        <Ex de="Außerhalb der Sprechzeiten ist der Arzt nicht erreichbar." en="The doctor can't be reached outside consultation hours." />
        <Ex de="Innerhalb des Gebäudes ist Rauchen verboten." en="Smoking is not allowed inside the building." />
        <p className="text-sm text-gray-500 mt-2">
          ⚠️ With a number and no article, use <strong>innerhalb von + Dativ</strong>: <em>innerhalb von zwei Wochen</em>.
        </p>
      </SectionCard>
    </div>
  )
}

function Andere() {
  return (
    <div className="space-y-6">
      <SectionCard num="1" title="(an)statt = anstelle">
        <Ex de="Anstatt der Stiefel kaufe ich Turnschuhe." en="Instead of the boots, I'm buying trainers." />
        <p className="text-sm text-gray-500 mt-2">
          Don't mix it up with <em>(an)statt … zu</em> + Infinitiv (instead of <strong>doing</strong> something):
          <em> Statt zu lernen, hat er ferngesehen.</em> (see <strong>um … zu</strong>)
        </p>
      </SectionCard>
      <SectionCard num="2" title="laut = nach, zufolge (Quelle)">
        <Ex de="Laut einer Studie haben die Arbeitnehmer immer mehr Krankheitstage." en="According to a study, employees are taking more and more sick days." />
        <p className="text-sm text-gray-500 mt-2">
          <em>laut</em> can also take the dative, and is often used without an article: <em>laut Gesetz, laut Vertrag</em>.
          <em> zufolge</em> comes <strong>after</strong> the noun, with the dative: <em>einer Studie zufolge</em>.
        </p>
      </SectionCard>
      <SectionCard num="3" title="bezüglich = in Bezug auf (Referenz)">
        <Ex de="Bezüglich Ihrer E-Mail vom 5. Dezember möchten wir Ihnen Folgendes mitteilen." en="With regard to your email of 5 December, we would like to inform you of the following." />
        <p className="text-sm text-gray-500 mt-2">
          A typical start of a formal letter. Same meaning: <em>in Bezug auf + Akk.</em>, <em>hinsichtlich + Gen.</em>
        </p>
      </SectionCard>
    </div>
  )
}

function GenitivOderDativ() {
  return (
    <div className="space-y-6">
      <SectionCard title="Formell: Genitiv · umgangssprachlich: oft Dativ">
        <MiniTable
          head={['formell (Brief, TELC)', 'umgangssprachlich']}
          rows={[
            ['wegen des Staus', 'wegen dem Stau'],
            ['trotz des Regens', 'trotz dem Regen'],
            ['während des Urlaubs', 'während dem Urlaub'],
            ['statt des Autos', 'statt dem Auto'],
          ]}
        />
        <p className="text-sm text-gray-500 mt-2">
          With <em>laut</em> and <em>dank</em>, the dative is also correct in writing. If you can't see the Genitiv
          (a plural noun with no article or adjective), use the dative or <em>von</em>: <em>mangels Beweisen</em>,
          <em> innerhalb von drei Tagen</em>.
        </p>
      </SectionCard>
    </div>
  )
}

// ─── Practice ─────────────────────────────────────────────────────────────────

const EXERCISES = [
  { id: 'ge1', usage: 'laut', question: '___ einer Studie haben Arbeitnehmer immer mehr Krankheitstage.', options: ['Laut', 'Trotz', 'Mangels', 'Anlässlich'], answer: 'Laut', explanation: 'According to a source → laut (= nach, zufolge).' },
  { id: 'ge2', usage: 'während', question: '___ des Unterrichts darf man nicht telefonieren.', options: ['Während', 'Statt', 'Dank', 'Laut'], answer: 'Während', explanation: 'A period of time → während + Genitiv.' },
  { id: 'ge3', usage: 'wegen + Genitiv', question: 'Wegen ___ Staus bin ich zu spät gekommen.', options: ['des', 'dem', 'den', 'der'], answer: 'des', explanation: 'der Stau → Genitiv: des Staus. (wegen dem Stau = spoken German)' },
  { id: 'ge4', usage: 'trotz', question: '___ des schlechten Wetters gehen wir spazieren.', options: ['Trotz', 'Wegen', 'Dank', 'Infolge'], answer: 'Trotz', explanation: 'Unexpected result (like obwohl) → trotz.' },
  { id: 'ge5', usage: 'Adjektiv im Genitiv', question: 'Trotz des schlecht___ Wetters gehen wir spazieren.', options: ['-en', '-e', '-es', '-em'], answer: '-en', explanation: 'After des, the adjective ends in -en: des schlechten Wetters.' },
  { id: 'ge6', usage: '(an)statt', question: '___ der Stiefel kaufe ich Turnschuhe.', options: ['Anstatt', 'Angesichts', 'Anlässlich', 'Außerhalb'], answer: 'Anstatt', explanation: 'Instead of → (an)statt = anstelle.' },
  { id: 'ge7', usage: 'dank', question: '___ meiner Erfahrungen konnte ich schnell einen guten Job finden.', options: ['Dank', 'Trotz', 'Mangels', 'Infolge'], answer: 'Dank', explanation: 'A reason with a good result → dank.' },
  { id: 'ge8', usage: 'dank oder wegen?', question: '___ des Regens ist das Konzert ausgefallen.', options: ['Wegen', 'Dank', 'Trotz', 'Laut'], answer: 'Wegen', explanation: 'Bad result → wegen (or infolge). dank is only for good results.' },
  { id: 'ge9', usage: 'angesichts', question: '___ der langen Schlange an der Kasse sind wir wieder gegangen.', options: ['Angesichts', 'Anlässlich', 'Laut', 'Innerhalb'], answer: 'Angesichts', explanation: 'In view of something you can see → angesichts.' },
  { id: 'ge10', usage: 'anlässlich', question: '___ seines 60. Geburtstages gab es eine große Feier.', options: ['Anlässlich', 'Angesichts', 'Mangels', 'Statt'], answer: 'Anlässlich', explanation: 'On the occasion of a celebration → anlässlich.' },
  { id: 'ge11', usage: 'mangels', question: '___ gültiger Beweise bekam der Täter keine Strafe.', options: ['Mangels', 'Dank', 'Laut', 'Während'], answer: 'Mangels', explanation: 'For lack of → mangels (weil etwas fehlt).' },
  { id: 'ge12', usage: 'innerhalb', question: '___ einer Woche müssen wir das Projekt abschließen.', options: ['Innerhalb', 'Außerhalb', 'Statt', 'Angesichts'], answer: 'Innerhalb', explanation: 'Within a period → innerhalb + Genitiv.' },
  { id: 'ge13', usage: 'außerhalb', question: '___ der Sprechzeiten ist der Arzt nicht erreichbar.', options: ['Außerhalb', 'Innerhalb', 'Bezüglich', 'Dank'], answer: 'Außerhalb', explanation: 'Outside the consultation hours → außerhalb.' },
  { id: 'ge14', usage: 'innerhalb von', question: 'Sie können die Ware innerhalb ___ 14 Tagen zurückgeben.', options: ['von', 'der', 'des', 'zu'], answer: 'von', explanation: 'A number without an article → innerhalb von + Dativ.' },
  { id: 'ge15', usage: 'infolge', question: '___ des Sturms waren einige Dächer zerstört.', options: ['Infolge', 'Dank', 'Anlässlich', 'Statt'], answer: 'Infolge', explanation: 'The result of an event (usually in the past) → infolge.' },
  { id: 'ge16', usage: 'bezüglich', question: '___ Ihrer E-Mail vom 5. Dezember möchten wir Ihnen Folgendes mitteilen.', options: ['Bezüglich', 'Während', 'Trotz', 'Mangels'], answer: 'Bezüglich', explanation: 'Regarding (formal letter) → bezüglich = in Bezug auf.' },
  { id: 'ge17', usage: 'Genitiv feminin', question: 'Bezüglich ___ Anfrage melden wir uns morgen bei Ihnen.', options: ['Ihrer', 'Ihre', 'Ihren', 'Ihrem'], answer: 'Ihrer', explanation: 'die Anfrage → Genitiv: Ihrer Anfrage.' },
  { id: 'ge18', usage: 'weil → wegen', question: 'Weil es stark geregnet hat … → ___ des starken Regens …', options: ['Wegen', 'Weil', 'Trotz', 'Statt'], answer: 'Wegen', explanation: 'weil + clause → wegen + noun in the Genitiv.' },
  { id: 'ge19', usage: 'obwohl → trotz', question: 'Obwohl er krank war … → ___ seiner Krankheit …', options: ['Trotz', 'Wegen', 'Dank', 'Infolge'], answer: 'Trotz', explanation: 'obwohl + clause → trotz + noun in the Genitiv.' },
  { id: 'ge20', usage: 'Genitiv maskulin', question: 'Während ___ Urlaubs habe ich viel gelesen.', options: ['meines', 'meinem', 'meinen', 'meiner'], answer: 'meines', explanation: 'der Urlaub → Genitiv: meines Urlaubs (the noun gets -s too).' },
  { id: 'ge21', usage: 'Genitiv Plural', question: 'Angesichts ___ Preise kaufen viele Leute weniger.', options: ['der hohen', 'die hohen', 'den hohen', 'dem hohen'], answer: 'der hohen', explanation: 'Plural Genitiv: der hohen Preise.' },
  { id: 'ge22', usage: 'formell', question: 'Welcher Satz passt in einen formellen Brief?', options: ['Wegen des Streiks fällt der Termin aus.', 'Wegen dem Streik fällt der Termin aus.', 'Wegen den Streik fällt der Termin aus.', 'Wegen der Streik fällt der Termin aus.'], answer: 'Wegen des Streiks fällt der Termin aus.', explanation: 'Formal writing → Genitiv: des Streiks. wegen dem Streik is spoken German.' },
  { id: 'ge23', usage: 'statt … zu', question: '___ zu lernen, hat er den ganzen Abend gespielt.', options: ['Statt', 'Wegen', 'Trotz', 'Während'], answer: 'Statt', explanation: 'statt … zu + Infinitiv = instead of doing something.' },
  { id: 'ge24', usage: 'dank', question: '___ der schnellen Hilfe der Nachbarn wurde niemand verletzt.', options: ['Dank', 'Trotz', 'Mangels', 'Statt'], answer: 'Dank', explanation: 'Good result → dank.' },
]
