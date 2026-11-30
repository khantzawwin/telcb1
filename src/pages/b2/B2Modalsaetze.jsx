import { BackToGrammar, ReferenceSection, PracticeHeading } from '../../components/DrillLayout'
import ChoiceDrill, { buildSession } from '../../components/ChoiceDrill'
import { SectionCard, MiniTable, Ex } from '../../components/LearnBlocks'

const SESSION_SIZE = 15

export default function B2Modalsaetze() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-10 py-8 sm:py-12">
      <BackToGrammar to="/grammar" label="B2 Grammatik" />
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Modalsätze</h1>
      <p className="text-base text-gray-500 mb-8">Wie? Auf welche Weise? · indem · dadurch, dass · durch + Akkusativ</p>

      <div className="space-y-4 mb-10">
        <ReferenceSection title="Überblick: drei Wege, das Wie zu sagen" defaultOpen>
          <Overview />
        </ReferenceSection>
        <ReferenceSection title="1. indem — Nebensatz">
          <Indem />
        </ReferenceSection>
        <ReferenceSection title="2. dadurch …, dass — Nebensatz">
          <Dadurch />
        </ReferenceSection>
        <ReferenceSection title="3. durch + Akkusativ — nur ein Nomen">
          <Durch />
        </ReferenceSection>
      </div>

      <PracticeHeading />
      <ChoiceDrill
        makeSession={() => buildSession(EXERCISES, SESSION_SIZE)}
        sessionKey="b2_modal"
        perfectText="Perfekt — du hast es geschafft, indem du alles richtig gemacht hast!"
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
          A <strong>Modalsatz</strong> answers the question <strong>Wie?</strong> or <strong>Auf welche Weise?</strong>:
          the <strong>method or process</strong> that leads to a result. <em>Wie kann man viel Geld verdienen?</em>
        </p>
      </div>
      <MiniTable
        head={['Form', 'Typ', 'Verb / Wortstellung']}
        rows={[
          ['indem', 'Nebensatz', 'Verb am Ende'],
          ['dadurch …, dass', 'dadurch im Hauptsatz (Pos. 3/4 …) + dass-Nebensatz', 'Verb am Ende (im dass-Satz)'],
          ['durch + Akk.', 'Präposition', 'kein Verb: nur ein Nomen'],
        ]}
      />
      <SectionCard title="Ein Ziel – drei Sätze: Wie kann man sich das Rauchen abgewöhnen?">
        <Ex de="Man kann sich das Rauchen abgewöhnen, indem man viel Sport treibt." en="You can give up smoking by doing a lot of sport." />
        <Ex de="Man kann sich das Rauchen dadurch abgewöhnen, dass man spezielles Kaugummi nutzt." en="You can give up smoking by using special chewing gum." />
        <Ex de="Man kann sich das Rauchen durch spezielle Pflaster abgewöhnen." en="You can give up smoking with special patches." />
      </SectionCard>
    </div>
  )
}

function Indem() {
  return (
    <div className="space-y-6">
      <SectionCard title="indem + … + Verb (Ende)" formula="Hauptsatz, indem + Subjekt + … + Verb">
        <Ex de="Man kann viel Geld verdienen, indem man Politiker wird." en="You can earn a lot of money by becoming a politician." />
        <Ex de="Man kann die B2-Prüfung bestehen, indem man regelmäßig lernt." en="You can pass the B2 exam by studying regularly." />
        <Ex de="Man kann gut kochen lernen, indem man YouTube-Videos schaut." en="You can learn to cook well by watching YouTube videos." />
        <Ex de="Indem man jeden Tag liest, verbessert man seinen Wortschatz." en="By reading every day, you improve your vocabulary." />
        <p className="text-sm text-gray-500 mt-2">
          The English <strong>by + -ing</strong> = <em>indem</em>. Both clauses usually have the <strong>same subject</strong>
          (<em>man … man</em>). If the indem-clause comes first → verb, comma, verb: <em>… <strong>liest</strong>,
          <strong> verbessert</strong> man …</em>
        </p>
      </SectionCard>
    </div>
  )
}

function Dadurch() {
  return (
    <div className="space-y-6">
      <SectionCard title="dadurch (im Hauptsatz) …, dass + … + Verb (Ende)" formula="Hauptsatz mit dadurch, dass + Subjekt + … + Verb">
        <Ex de="Man kann die B2-Prüfung dadurch bestehen, dass man regelmäßig lernt." en="You can pass the B2 exam by studying regularly." />
        <Ex de="Man kann eine günstige Wohnung dadurch finden, dass man auf einer App sucht." en="You can find a cheap flat by searching on an app." />
        <Ex de="Man kann dadurch abnehmen, dass man ins Fitnessstudio geht." en="You can lose weight by going to the gym." />
        <Ex de="Man kann neue Leute dadurch kennenlernen, dass man in andere Länder reist." en="You can meet new people by travelling to other countries." />
        <p className="text-sm text-gray-500 mt-2">
          Same meaning as <em>indem</em>, but in two parts. <strong>dadurch</strong> stays in the main clause, in the
          middle (position 3, 4 …, before the infinitive). The <strong>dass</strong>-clause comes after the comma with
          the verb at the end. It stresses the method a little more.
        </p>
      </SectionCard>
    </div>
  )
}

function Durch() {
  return (
    <div className="space-y-6">
      <SectionCard title="durch + Akkusativ" formula="durch + Akk. (ein Nomen, kein Verb)">
        <Ex de="Man kann eine günstige Wohnung durch die App finden." en="You can find a cheap flat through the app." />
        <Ex de="Man kann durch Sport abnehmen." en="You can lose weight through sport." />
        <Ex de="Man kann viel Geld durch Kriminalität verdienen." en="You can earn a lot of money through crime." />
        <MiniTable
          head={['Nebensatz (indem)', 'Nomen (durch + Akk.)']}
          rows={[
            ['indem man regelmäßig lernt', 'durch regelmäßiges Lernen'],
            ['indem man Sport treibt', 'durch Sport'],
            ['indem man spezielle Pflaster benutzt', 'durch spezielle Pflaster'],
            ['indem man eine App nutzt', 'durch eine App / durch die Nutzung einer App'],
          ]}
        />
        <p className="text-sm text-gray-500 mt-2">
          The <strong>nominal style</strong> (<em>durch</em>) is shorter and more formal, which is good for TELC Schreiben.
          Infinitive → noun: <em>lernen → das Lernen</em>, so <em>durch regelmäßiges Lernen</em>.
        </p>
      </SectionCard>
    </div>
  )
}

// ─── Practice ─────────────────────────────────────────────────────────────────

const OPTS = ['indem', 'dadurch', 'durch', 'damit']

const EXERCISES = [
  { id: 'mo1', usage: 'indem', question: 'Man kann die B2-Prüfung bestehen, ___ man regelmäßig lernt.', options: OPTS, answer: 'indem', explanation: 'Wie? + Nebensatz with the verb at the end → indem.' },
  { id: 'mo2', usage: 'durch', question: 'Man kann ___ Sport abnehmen.', options: OPTS, answer: 'durch', explanation: 'Only a noun, no verb → durch + Akkusativ.' },
  { id: 'mo3', usage: 'dadurch … dass', question: 'Man kann ___ abnehmen, dass man ins Fitnessstudio geht.', options: OPTS, answer: 'dadurch', explanation: 'dass after the comma → dadurch in the main clause.' },
  { id: 'mo4', usage: 'dadurch … dass', question: 'Man kann die Prüfung dadurch bestehen, ___ man regelmäßig lernt.', options: ['dass', 'indem', 'damit', 'weil'], answer: 'dass', explanation: 'dadurch …, dass – the two parts belong together.' },
  { id: 'mo5', usage: 'Wortstellung', question: 'Man kann viel Geld verdienen, indem man Politiker ___.', options: ['wird', 'wird man', 'werden', 'man wird'], answer: 'wird', explanation: 'indem = Nebensatz → conjugated verb at the end.' },
  { id: 'mo6', usage: 'durch + Akk.', question: 'Man kann eine günstige Wohnung durch ___ App finden.', options: ['die', 'der', 'dem', 'den'], answer: 'die', explanation: 'durch + Akkusativ: die App → die App.' },
  { id: 'mo7', usage: 'durch + Akk.', question: 'Sie hat ihren Job durch ___ Freund bekommen.', options: ['einen', 'einem', 'ein', 'eines'], answer: 'einen', explanation: 'durch + Akkusativ: der Freund → einen Freund.' },
  { id: 'mo8', usage: 'Nominalisierung', question: 'indem man regelmäßig lernt → durch ___ Lernen', options: ['regelmäßiges', 'regelmäßig', 'regelmäßigen', 'regelmäßiger'], answer: 'regelmäßiges', explanation: 'das Lernen (neuter), no article, Akkusativ → regelmäßiges Lernen.' },
  { id: 'mo9', usage: 'indem', question: 'Man kann sich das Rauchen abgewöhnen, ___ man viel Sport treibt.', options: OPTS, answer: 'indem', explanation: 'Method + verb at the end → indem.' },
  { id: 'mo10', usage: 'Wortstellung', question: 'Indem man jeden Tag liest, ___ seinen Wortschatz.', options: ['verbessert man', 'man verbessert', 'man seinen Wortschatz verbessert', 'verbessern man'], answer: 'verbessert man', explanation: 'indem-clause first → the main clause starts with the verb.' },
  { id: 'mo11', usage: 'Wortstellung', question: 'Welcher Satz ist richtig?', options: ['Man kann neue Leute dadurch kennenlernen, dass man reist.', 'Man kann neue Leute kennenlernen dadurch, dass man reist.', 'Dadurch man kann neue Leute kennenlernen, dass man reist.', 'Man kann neue Leute dadurch kennenlernen, dass reist man.'], answer: 'Man kann neue Leute dadurch kennenlernen, dass man reist.', explanation: 'dadurch goes in the middle of the main clause (before the infinitive); dass-clause with the verb at the end.' },
  { id: 'mo12', usage: 'Bedeutung', question: '„by + -ing“ (by studying) heißt auf Deutsch …', options: ['indem', 'damit', 'weil', 'obwohl'], answer: 'indem', explanation: 'indem = by doing something (method).' },
  { id: 'mo13', usage: 'indem vs. damit', question: 'Ich lerne jeden Tag, ___ ich die Prüfung bestehe.', options: ['damit', 'indem', 'durch', 'dadurch'], answer: 'damit', explanation: 'Goal (Wozu?) → damit. indem is the method (Wie?).' },
  { id: 'mo14', usage: 'indem vs. damit', question: 'Ich bestehe die Prüfung, ___ ich jeden Tag lerne.', options: ['indem', 'damit', 'durch', 'dass'], answer: 'indem', explanation: 'How do I pass? By studying every day → indem (method).' },
  { id: 'mo15', usage: 'durch', question: 'Man kann viel Geld ___ Kriminalität verdienen.', options: OPTS, answer: 'durch', explanation: 'A single noun → durch.' },
  { id: 'mo16', usage: 'dadurch … dass', question: 'Man kann eine Wohnung ___ finden, dass man auf einer App sucht.', options: OPTS, answer: 'dadurch', explanation: '…, dass later in the sentence → dadurch.' },
  { id: 'mo17', usage: 'Umformung', question: 'Man kann sich das Rauchen durch spezielle Pflaster abgewöhnen. → …, indem man spezielle Pflaster ___.', options: ['benutzt', 'benutzen', 'benutzt man', 'zu benutzen'], answer: 'benutzt', explanation: 'durch + noun → indem + verb at the end.' },
  { id: 'mo18', usage: 'Wortstellung', question: 'Man kann gut kochen lernen, indem man YouTube-Videos ___.', options: ['schaut', 'schaut man', 'schauen', 'man schaut'], answer: 'schaut', explanation: 'indem → verb at the end.' },
]
