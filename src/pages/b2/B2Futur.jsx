import { BackToGrammar, ReferenceSection, PracticeHeading } from '../../components/DrillLayout'
import ChoiceDrill, { buildSession } from '../../components/ChoiceDrill'
import { SectionCard, MiniTable, Ex } from '../../components/LearnBlocks'

const SESSION_SIZE = 15

export default function B2Futur() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-10 py-8 sm:py-12">
      <BackToGrammar to="/grammar" label="B2 Grammatik" />
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Futur I & Futur II</h1>
      <p className="text-base text-gray-500 mb-8">Vorhersagen · Pläne · Versprechen · mit Modalverb · im Passiv · Vermutungen</p>

      <div className="space-y-4 mb-10">
        <ReferenceSection title="Überblick" defaultOpen>
          <Overview />
        </ReferenceSection>
        <ReferenceSection title="1. Futur I: werden + Infinitiv">
          <FuturEins />
        </ReferenceSection>
        <ReferenceSection title="2. Futur I mit Modalverb & im Passiv">
          <ModalPassiv />
        </ReferenceSection>
        <ReferenceSection title="3. Futur II: werden + Partizip II + haben / sein">
          <FuturZwei />
        </ReferenceSection>
        <ReferenceSection title="4. Vermutungen mit Futur (wohl, sicher, bestimmt)">
          <Vermutung />
        </ReferenceSection>
        <ReferenceSection title="5. Typische Fehler">
          <Fehler />
        </ReferenceSection>
      </div>

      <PracticeHeading />
      <ChoiceDrill
        makeSession={() => buildSession(EXERCISES, SESSION_SIZE)}
        sessionKey="b2_futur"
        perfectText="Perfekt — du wirst die Prüfung bestimmt bestanden haben!"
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
          <strong>Futur I</strong> talks about the future as a <strong>process</strong>: what will happen.
          <strong> Futur II</strong> looks back from a point in the future: what <strong>will have happened</strong> (finished) by then.
          In everyday German people often use the Präsens + time word (<em>Morgen fahre ich nach Berlin</em>), but for
          predictions, promises and plans in writing and discussions, Futur I is normal.
        </p>
      </div>
      <MiniTable
        head={['', 'Bildung', 'Beispiel']}
        rows={[
          ['Futur I', 'werden + Infinitiv', <>Ich <strong>werde</strong> mein Studium <strong>abschließen</strong>.</>],
          ['Futur I + Modalverb', 'werden + Infinitiv + Modalverb', <>Gustav <strong>wird</strong> eine Lösung <strong>finden können</strong>.</>],
          ['Futur I Passiv', 'werden + Partizip II + werden', <>Es <strong>werden</strong> mehr E-Autos <strong>gebaut werden</strong>.</>],
          ['Futur II', 'werden + Partizip II + haben/sein', <>Bis Juli <strong>werde</strong> ich mein Studium <strong>abgeschlossen haben</strong>.</>],
        ]}
      />
      <MiniTable
        head={['Person', 'werden', 'Person', 'werden']}
        rows={[
          ['ich', 'werde', 'wir', 'werden'],
          ['du', 'wirst', 'ihr', 'werdet'],
          ['er / sie / es / man', 'wird', 'sie / Sie', 'werden'],
        ]}
      />
    </div>
  )
}

function FuturEins() {
  return (
    <div className="space-y-6">
      <SectionCard num="1" title="Satzbau" formula="werden (Position 2) … Infinitiv (Ende)">
        <Ex de="Gustav wird eine Lösung finden." en="Gustav will find a solution." />
        <Ex de="Wird Gustav eine Lösung finden?" en="Will Gustav find a solution?" />
        <Ex de="Ich glaube, dass Gustav eine Lösung finden wird." en="I think Gustav will find a solution. (Nebensatz: werden at the very end)" />
      </SectionCard>
      <SectionCard num="2" title="Wofür benutzt man Futur I?">
        <MiniTable
          head={['Funktion', 'Beispiel']}
          rows={[
            ['Vorhersage / Prognose', 'Der Meeresspiegel wird weiter ansteigen.'],
            ['Versprechen', 'Wir werden Ihnen den Schaden ersetzen.'],
            ['Pläne & Vorsätze', 'Nächstes Jahr werde ich ein Studium anfangen.'],
            ['Aufforderung (streng)', 'Du wirst jetzt sofort dein Zimmer aufräumen!'],
            ['Vermutung über jetzt', 'Er wird wohl noch im Büro sein.'],
          ]}
        />
      </SectionCard>
      <SectionCard num="3" title="Fragen über die Zukunft (aus dem Unterricht)">
        <Ex de="Werden wir häufiger in den Weltraum reisen?" en="Will we travel into space more often?" />
        <Ex de="Wird es in der Zukunft genug Nahrung für alle geben?" en="Will there be enough food for everyone in the future?" />
        <Ex de="Werden Eisbären aussterben?" en="Will polar bears die out?" />
        <Ex de="Wird die KI unsere Arbeit ersetzen?" en="Will AI replace our work?" />
      </SectionCard>
    </div>
  )
}

function ModalPassiv() {
  return (
    <div className="space-y-6">
      <SectionCard num="1" title="Futur I mit Modalverb" formula="werden … Infinitiv + Modalverb (Infinitiv)">
        <Ex de="Werden die neuen Medikamente Krankheiten heilen können?" en="Will the new medicines be able to cure diseases?" />
        <Ex de="Werde ich meine Miete zahlen können?" en="Will I be able to pay my rent?" />
        <Ex de="Werden wir in der Zukunft alles per Handy bezahlen müssen?" en="Will we have to pay for everything by phone in the future?" />
        <p className="text-sm text-gray-500 mt-2">
          The modal verb stays in the <strong>infinitive</strong> at the very end: <em>heilen können</em>, <em>bezahlen müssen</em>.
          In a Nebensatz: <em>…, ob wir alles per Handy <strong>werden bezahlen müssen</strong></em> (werden comes before the two infinitives).
        </p>
      </SectionCard>
      <SectionCard num="2" title="Futur I Passiv" formula="werden … Partizip II + werden">
        <Ex de="Werden in Deutschland mehr Elektroautos gebaut werden?" en="Will more electric cars be built in Germany?" />
        <Ex de="Werden noch mehr Windkraftwerke gebaut werden?" en="Will even more wind farms be built?" />
        <Ex de="Wird in der Zukunft Sport anstelle von Medikamenten verschrieben werden?" en="Will sport be prescribed instead of medicine in the future?" />
        <MiniTable
          head={['', 'Aktiv', 'Passiv']}
          rows={[
            ['Präsens', 'Man baut mehr E-Autos.', 'Mehr E-Autos werden gebaut.'],
            ['Futur I', 'Man wird mehr E-Autos bauen.', 'Mehr E-Autos werden gebaut werden.'],
          ]}
        />
        <p className="text-sm text-gray-500 mt-2">
          ⚠️ <em>Werden mehr E-Autos gebaut?</em> is <strong>Präsens</strong> Passiv. The Futur needs the second <em>werden</em> at the end.
        </p>
      </SectionCard>
    </div>
  )
}

function FuturZwei() {
  return (
    <div className="space-y-6">
      <SectionCard num="1" title="Bildung" formula="werden … Partizip II + haben / sein">
        <p className="text-base text-gray-700 mb-3">
          Same <em>haben / sein</em> as in the Perfekt: <em>hat abgeschlossen → wird abgeschlossen haben</em>,
          <em> ist ausgestorben → wird ausgestorben sein</em>.
        </p>
        <MiniTable
          head={['Futur I (Prozess)', 'Futur II (abgeschlossen)']}
          rows={[
            ['Ich werde bis Ende Juli mein Studium abschließen.', 'Ich werde bis Ende Juli mein Studium abgeschlossen haben.'],
            ['Werden die Thunfische bald aussterben?', 'Werden die Thunfische bald ausgestorben sein?'],
            ['Im März werde ich die B2-Prüfung machen.', 'Im März werde ich die B2-Prüfung bestanden haben.'],
          ]}
        />
      </SectionCard>
      <SectionCard num="2" title="Im Jahr 2111 …" formula="Zeitpunkt in der Zukunft + Futur II">
        <Ex de="Im Jahr 2111 werden die Politiker gemeinsame Lösungen gefunden haben." en="By 2111 politicians will have found common solutions." />
        <Ex de="Im Jahr 2111 werden sich alternative Energien durchgesetzt haben." en="By 2111 alternative energies will have caught on." />
        <Ex de="Im Jahr 2111 wird die Anzahl der Überschwemmungen abgenommen haben." en="By 2111 the number of floods will have decreased." />
        <Ex de="Im Jahr 2111 wird der Meeresspiegel langsamer als erwartet gestiegen sein." en="By 2111 the sea level will have risen more slowly than expected." />
        <Ex de="Im Jahr 2111 werden die Menschen Kontakt zu Außerirdischen aufgenommen haben." en="By 2111 people will have made contact with aliens." />
      </SectionCard>
      <SectionCard num="3" title="Meine Ziele bis 2030">
        <Ex de="Im Jahr 2030 werde ich einen guten Job gefunden haben." en="By 2030 I will have found a good job." />
        <Ex de="Bis 2030 werde ich ein Gewerbe eröffnet haben." en="By 2030 I will have opened a business." />
        <Ex de="Bis 2030 werde ich den Führerschein gemacht haben." en="By 2030 I will have got my driving licence." />
      </SectionCard>
    </div>
  )
}

function Vermutung() {
  return (
    <div className="space-y-6">
      <SectionCard num="1" title="Vermutung über die Gegenwart → Futur I + wohl">
        <Ex de="Wo ist Tom? — Er wird wohl noch im Stau stehen." en="Where's Tom? — He's probably still stuck in traffic." />
      </SectionCard>
      <SectionCard num="2" title="Vermutung über die Vergangenheit → Futur II + wohl">
        <Ex de="Tom ist nicht da. — Er wird wohl den Zug verpasst haben." en="Tom isn't here. — He has probably missed the train." />
        <Ex de="Sie wird die E-Mail sicher schon gelesen haben." en="She has surely read the email already." />
        <p className="text-sm text-gray-500 mt-2">
          Signal words: <em>wohl, sicher, bestimmt, wahrscheinlich, vermutlich</em>. No future meaning here, only a guess.
        </p>
      </SectionCard>
    </div>
  )
}

function Fehler() {
  return (
    <MiniTable
      head={['✗ Falsch', '✓ Richtig', 'Warum']}
      rows={[
        ['Im Jahr 2111 werde alternative Energien sich durchgesetzt haben.', 'Im Jahr 2111 werden sich alternative Energien durchgesetzt haben.', 'Plural subject → werden; sich comes right after the verb.'],
        ['Werden Temperatur noch mehr ansteigen?', 'Werden die Temperaturen noch mehr ansteigen?', 'Plural subject needs the plural noun + article.'],
        ['Wird die Nahrung genug sein?', 'Wird es genug Nahrung geben?', 'es gibt + Akk. = there is / are.'],
        ['Gustav wird eine Lösung können finden.', 'Gustav wird eine Lösung finden können.', 'Modal verb goes last.'],
        ['Ich werde bis Juli mein Studium abgeschlossen sein.', 'Ich werde bis Juli mein Studium abgeschlossen haben.', 'abschließen → hat abgeschlossen → haben.'],
      ]}
    />
  )
}

// ─── Exercises ────────────────────────────────────────────────────────────────

const EXERCISES = [
  { id: 'fu1', usage: 'werden konjugieren', question: '___ wir häufiger in den Weltraum reisen?', options: ['Werden', 'Wird', 'Werdet', 'Würden'], answer: 'Werden', explanation: 'wir → werden.' },
  { id: 'fu2', usage: 'werden konjugieren', question: 'Du ___ eine gute Lösung finden, da bin ich sicher.', options: ['wirst', 'wird', 'werdest', 'werdet'], answer: 'wirst', explanation: 'du → wirst (e → i, like nehmen → nimmst).' },
  { id: 'fu3', usage: 'werden konjugieren', question: '___ die KI unsere Arbeit ersetzen?', options: ['Wird', 'Werden', 'Wirst', 'Wurde'], answer: 'Wird', explanation: 'die KI = sie (Singular) → wird.' },
  { id: 'fu4', usage: 'Futur I', question: 'Der Meeresspiegel wird in der Zukunft weiter ___.', options: ['ansteigen', 'angestiegen', 'steigt an', 'anzusteigen'], answer: 'ansteigen', explanation: 'Futur I = werden + Infinitiv (at the end, separable verbs stay together).' },
  { id: 'fu5', usage: 'Futur I + Modalverb', question: 'Werden die neuen Medikamente Krankheiten ___?', options: ['heilen können', 'können heilen', 'geheilt können', 'heilen gekonnt'], answer: 'heilen können', explanation: 'werden … Infinitiv + Modalverb im Infinitiv: heilen können.' },
  { id: 'fu6', usage: 'Futur I + Modalverb', question: 'Werde ich meine Miete zahlen ___?', options: ['können', 'kann', 'gekonnt', 'konnte'], answer: 'können', explanation: 'The modal verb stays in the infinitive at the end.' },
  { id: 'fu7', usage: 'Futur I Passiv', question: 'Werden noch mehr Windkraftwerke gebaut ___?', options: ['werden', 'sein', 'haben', 'worden'], answer: 'werden', explanation: 'Futur Passiv = werden … Partizip II + werden.' },
  { id: 'fu8', usage: 'Präsens oder Futur Passiv?', question: '„Werden in Deutschland mehr E-Autos gebaut?“ — Welche Zeit ist das?', options: ['Präsens Passiv', 'Futur I Passiv', 'Futur II', 'Perfekt Passiv'], answer: 'Präsens Passiv', explanation: 'Only one werden + Partizip II → Präsens Passiv. Futur needs „… gebaut werden“.' },
  { id: 'fu9', usage: 'Futur I Passiv', question: 'In der Zukunft ___ vielleicht Sport anstelle von Medikamenten verschrieben werden.', options: ['wird', 'werden', 'ist', 'hat'], answer: 'wird', explanation: 'Subject: Sport (Singular) → wird … verschrieben werden.' },
  { id: 'fu10', usage: 'Futur II + haben', question: 'Bis Ende Juli werde ich mein Studium abgeschlossen ___.', options: ['haben', 'sein', 'werden', 'gehabt'], answer: 'haben', explanation: 'abschließen → hat abgeschlossen → Futur II: abgeschlossen haben.' },
  { id: 'fu11', usage: 'Futur II + sein', question: 'Werden die Thunfische bald ausgestorben ___?', options: ['sein', 'haben', 'werden', 'gewesen'], answer: 'sein', explanation: 'aussterben → ist ausgestorben → ausgestorben sein.' },
  { id: 'fu12', usage: 'Futur II', question: 'Im März werde ich die B2-Prüfung ___ haben.', options: ['bestanden', 'bestehen', 'bestand', 'bestehe'], answer: 'bestanden', explanation: 'Futur II = werden + Partizip II + haben.' },
  { id: 'fu13', usage: 'Futur II + sein', question: 'Im Jahr 2111 wird der Meeresspiegel langsamer als erwartet gestiegen ___.', options: ['sein', 'haben', 'werden', 'worden'], answer: 'sein', explanation: 'steigen → ist gestiegen → gestiegen sein.' },
  { id: 'fu14', usage: 'Futur II, reflexiv', question: 'Im Jahr 2111 ___ sich alternative Energien durchgesetzt haben.', options: ['werden', 'wird', 'werde', 'sind'], answer: 'werden', explanation: 'alternative Energien = Plural → werden.' },
  { id: 'fu15', usage: 'Futur II', question: 'Bis 2030 werde ich ein Gewerbe ___.', options: ['eröffnet haben', 'eröffnet sein', 'eröffnen haben', 'eröffnet werden'], answer: 'eröffnet haben', explanation: 'eröffnen → hat eröffnet → eröffnet haben.' },
  { id: 'fu16', usage: 'Futur I oder II?', question: 'Bis morgen Abend ___ ich den Bericht geschrieben haben.', options: ['werde', 'wurde', 'würde', 'habe'], answer: 'werde', explanation: 'Finished by a future time → Futur II: werde … geschrieben haben.' },
  { id: 'fu17', usage: 'Vermutung (Gegenwart)', question: 'Wo ist Tom? — Er wird wohl noch im Stau ___.', options: ['stehen', 'gestanden', 'steht', 'gestanden haben'], answer: 'stehen', explanation: 'Guess about now → Futur I + wohl: wird … stehen.' },
  { id: 'fu18', usage: 'Vermutung (Vergangenheit)', question: 'Tom ist nicht gekommen. — Er wird wohl den Zug verpasst ___.', options: ['haben', 'sein', 'werden', 'hat'], answer: 'haben', explanation: 'Guess about the past → Futur II + wohl: wird … verpasst haben.' },
  { id: 'fu19', usage: 'Nebensatz', question: 'Ich glaube, dass die Preise weiter steigen ___.', options: ['werden', 'wird', 'werden steigen', 'sind'], answer: 'werden', explanation: 'In a Nebensatz, werden goes to the end: … steigen werden.' },
  { id: 'fu20', usage: 'Funktion', question: '„Wir werden Ihnen den Schaden ersetzen.“ — Was drückt Futur I hier aus?', options: ['ein Versprechen', 'eine Vermutung', 'eine Vergangenheit', 'einen Wunsch'], answer: 'ein Versprechen', explanation: 'A company promises something → Versprechen.' },
  { id: 'fu21', usage: 'es gibt im Futur', question: 'Wird es in der Zukunft genug Nahrung für alle ___?', options: ['geben', 'sein', 'haben', 'gegeben'], answer: 'geben', explanation: 'es gibt → es wird … geben (there will be).' },
  { id: 'fu22', usage: 'Futur I + müssen', question: 'Werden wir in der Zukunft alles per Handy bezahlen ___?', options: ['müssen', 'gemusst', 'muss', 'mussten'], answer: 'müssen', explanation: 'werden … bezahlen müssen.' },
  { id: 'fu23', usage: 'Futur II + aufnehmen', question: 'Bis 2111 werden die Menschen Kontakt zu Außerirdischen ___ haben.', options: ['aufgenommen', 'aufnehmen', 'genommen auf', 'aufnahmen'], answer: 'aufgenommen', explanation: 'Kontakt aufnehmen → hat aufgenommen → aufgenommen haben.' },
  { id: 'fu24', usage: 'Futur II + abnehmen', question: 'Im Jahr 2111 wird die Anzahl der Überschwemmungen ___ haben.', options: ['abgenommen', 'abnehmen', 'abgenommen sein', 'abnahm'], answer: 'abgenommen', explanation: 'abnehmen (= weniger werden) → hat abgenommen.' },
]
