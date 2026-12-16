import { useState, useEffect } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from '../../firebase'
import { useAuth } from '../../contexts/AuthContext'
import { useNotes } from '../../contexts/NotesContext'
import { getTodayKey } from '../../utils/srs'
import UpNext from '../../components/UpNext'
import { ReferenceSection } from '../../components/DrillLayout'
import { FeedbackPanel } from '../Writing'
import { B2_WRITING_SESSION, b2WritingModeForDay } from '../../utils/b2Writing'

// B2 Schreiben, job-focused (telc Deutsch-Test für den Beruf B2 style):
//   • Berufliche E-Mail — reply to a colleague, boss, customer or supplier (4 Leitpunkte)
//   • Forumsbeitrag    — one company proposal; give a reasoned opinion (exam format, no bullet points)
// After marking, a second Gemini call suggests vocabulary, preferring words from the B2 Vocab list.
// Same 45-point feedback as B1 so FeedbackPanel can be shared.

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY
const GEMINI_URL = GEMINI_API_KEY
  ? `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${GEMINI_API_KEY}`
  : null

const PASS_MARK = 27 // 60 %
const TARGET = { min: 130, max: 200, label: 'etwa 150 Wörter' }


// ─── Berufliche E-Mails ───────────────────────────────────────────────────────

const EMAILS = [
  {
    id: 'e1', type: 'halbformal',
    title: 'Mitarbeitergespräch',
    instruction: 'Ihre Vorgesetzte hat Ihnen geschrieben. Antworten Sie ihr.',
    incomingEmail: {
      from: 'Sabine Krüger – Teamleitung Vertrieb',
      subject: 'Ihr jährliches Mitarbeitergespräch',
      body: `Guten Tag,

wie jedes Jahr möchte ich mit allen Mitarbeiterinnen und Mitarbeitern ein Mitarbeitergespräch unter vier Augen führen. Dabei geht es um Ihre Leistung im letzten Jahr, Ihre Ziele und Ihre Wünsche für die Zukunft.

Bitte teilen Sie mir bis Freitag mit, welcher Termin in der nächsten Woche für Sie passt und welche Themen Sie gern ansprechen möchten.

Viele Grüße
Sabine Krüger`,
    },
    addressee: 'Frau Krüger',
    points: [
      'Bestätigen Sie das Gespräch und schlagen Sie einen Termin vor.',
      'Schätzen Sie kurz Ihre Arbeitsleistung im letzten Jahr ein.',
      'Nennen Sie ein berufliches Ziel, das Sie verwirklichen möchten.',
      'Sprechen Sie das Thema Gehaltserhöhung oder Weiterbildung an.',
    ],
  },
  {
    id: 'e2', type: 'formal',
    title: 'Reklamation eines Kunden',
    instruction: 'Ein Kunde hat sich beschwert. Antworten Sie ihm im Namen Ihrer Firma.',
    incomingEmail: {
      from: 'Thomas Wendt',
      subject: 'Defekte Wanderjacke – Bestellung Nr. 48213',
      body: `Sehr geehrte Damen und Herren,

vor drei Wochen habe ich bei Ihnen eine Wanderjacke gekauft, die laut Beschreibung wasserfest ist. Schon beim ersten Regen ist Wasser durch die Nähte gekommen. Ich bin sehr enttäuscht, denn die Jacke war keine billige Anschaffung.

Ich erwarte, dass Sie den Mangel beseitigen oder mir den Kaufpreis zurückerstatten. Den Kassenbeleg habe ich aufbewahrt.

Mit freundlichen Grüßen
Thomas Wendt`,
    },
    addressee: 'Herrn Wendt',
    points: [
      'Entschuldigen Sie sich und zeigen Sie Verständnis.',
      'Erklären Sie, was der Kunde jetzt tun muss (Jacke einschicken, Beleg).',
      'Bieten Sie zwei Lösungen an (Umtausch oder Rückerstattung).',
      'Bieten Sie aus Kulanz eine kleine Entschädigung an.',
    ],
  },
  {
    id: 'e3', type: 'formal',
    title: 'Lieferverzögerung',
    instruction: 'Ein Lieferant hat Ihnen geschrieben. Antworten Sie ihm als Einkäufer/in Ihrer Firma.',
    incomingEmail: {
      from: 'Hansen Bürotechnik GmbH – Auftragsbearbeitung',
      subject: 'Ihre Bestellung Nr. 7731 – Lieferverzögerung',
      body: `Sehr geehrte Damen und Herren,

leider müssen wir Ihnen mitteilen, dass sich die Lieferung der 25 Bürostühle aus Ihrer Bestellung Nr. 7731 um etwa drei Wochen verzögert. Grund dafür sind Probleme bei unserem Hersteller.

Wir bitten um Ihr Verständnis. Bitte teilen Sie uns mit, ob Sie die Bestellung unter diesen Bedingungen aufrechterhalten möchten.

Mit freundlichen Grüßen
Ihr Team von Hansen Bürotechnik`,
    },
    addressee: 'die Firma Hansen Bürotechnik',
    points: [
      'Drücken Sie Ihre Unzufriedenheit über die Verspätung aus.',
      'Erklären Sie, welche Folgen die Verzögerung für Ihre Firma hat.',
      'Fragen Sie nach einer Teillieferung oder einer anderen Lösung.',
      'Fordern Sie einen Preisnachlass und setzen Sie eine Frist.',
    ],
  },
  {
    id: 'e4', type: 'halbformal',
    title: 'Leere Regale',
    instruction: 'Ihr Filialleiter bittet um Vorschläge. Antworten Sie ihm.',
    incomingEmail: {
      from: 'Markus Brandt – Filialleitung',
      subject: 'Problem: leere Regale am Nachmittag',
      body: `Hallo zusammen,

in den letzten Wochen haben sich viele Kunden darüber beklagt, dass nachmittags Regale leer sind, besonders bei Obst und Gemüse. Ich möchte das Problem langfristig lösen.

Bitte schicken Sie mir bis Mittwoch Ihre Ideen. Was sind Ihrer Meinung nach die Ursachen und was können wir ändern?

Danke und viele Grüße
Markus Brandt`,
    },
    addressee: 'Herrn Brandt',
    points: [
      'Nennen Sie mögliche Ursachen für das Problem.',
      'Schlagen Sie eine Lösung für die Aushilfskräfte vor (z. B. Schulung).',
      'Schlagen Sie vor, wer für welche Abteilung zuständig sein soll.',
      'Bieten Sie an, das Thema in der nächsten Teambesprechung vorzustellen.',
    ],
  },
  {
    id: 'e5', type: 'formal',
    title: 'Catering-Bestellung',
    instruction: 'Ein Catering-Service hat Ihnen geantwortet. Schreiben Sie zurück.',
    incomingEmail: {
      from: 'Feinkost Fischler – Catering',
      subject: 'Re: Anfrage Häppchen für Ihre Veranstaltung',
      body: `Sehr geehrte Damen und Herren,

vielen Dank für Ihre Anfrage. Gern liefern wir Häppchen und Getränke für Ihre Firmenveranstaltung am 18. Januar.

Damit wir Ihnen ein genaues Angebot machen können, geben Sie uns bitte noch die Teilnehmerzahl Bescheid. Außerdem möchten wir wissen, ob es besondere Wünsche gibt (vegetarisch, Allergien) und wann genau wir liefern sollen.

Mit freundlichen Grüßen
Feinkost Fischler`,
    },
    addressee: 'Feinkost Fischler',
    points: [
      'Nennen Sie die Teilnehmerzahl und den Anlass der Veranstaltung.',
      'Beschreiben Sie besondere Wünsche zum Essen.',
      'Nennen Sie Lieferzeit und Lieferort.',
      'Fragen Sie nach dem Preis und den Zahlungsbedingungen.',
    ],
  },
  {
    id: 'e6', type: 'halbformal',
    title: 'Urlaubsvertretung',
    instruction: 'Ein Kollege hat Ihnen geschrieben. Antworten Sie ihm.',
    incomingEmail: {
      from: 'Jan Meier',
      subject: 'Kannst du mich im Urlaub vertreten?',
      body: `Hallo,

ich bin vom 3. bis 14. März im Urlaub und brauche eine Vertretung. Es geht vor allem um die Kundenanfragen und um ein wichtiges Projekt, das bis Ende März fertig sein muss.

Hättest du Zeit, das zu übernehmen? Ich könnte dir vorher alles erklären.

Viele Grüße
Jan`,
    },
    addressee: 'Jan',
    points: [
      'Sagen Sie zu oder ab und begründen Sie Ihre Antwort.',
      'Nennen Sie Bedingungen (z. B. eigene Termine, Arbeitsbelastung).',
      'Schlagen Sie einen Termin für die Übergabe vor.',
      'Fragen Sie, wer bei Problemen zuständig ist.',
    ],
  },
  {
    id: 'e7', type: 'formal',
    title: 'Anmeldung zur Schulung',
    instruction: 'Die Personalabteilung hat Ihnen geschrieben. Antworten Sie.',
    incomingEmail: {
      from: 'Personalabteilung – Weiterbildung',
      subject: 'Neue Schulungen im Frühjahr',
      body: `Sehr geehrte Mitarbeiterinnen und Mitarbeiter,

auch in diesem Frühjahr bieten wir wieder interne Schulungen an, zum Beispiel zu Kundenservice, Projektmanagement und Excel. Die Kosten übernimmt die Firma, die Schulungen finden während der Arbeitszeit statt.

Wenn Sie an einer Schulung teilnehmen möchten, schreiben Sie uns bitte, welche Sie interessiert und warum.

Mit freundlichen Grüßen
Ihre Personalabteilung`,
    },
    addressee: 'die Personalabteilung',
    points: [
      'Nennen Sie die Schulung, an der Sie teilnehmen möchten.',
      'Begründen Sie, warum diese Schulung für Ihre Arbeit wichtig ist.',
      'Fragen Sie nach Terminen und Dauer.',
      'Klären Sie, wer Sie während der Schulung vertritt.',
    ],
  },
  {
    id: 'e8', type: 'formal',
    title: 'Messe-Anfrage',
    instruction: 'Ein Interessent hat Ihre Firma auf der Messe besucht. Antworten Sie ihm.',
    incomingEmail: {
      from: 'Claudia Roth – Hotel Alpenblick',
      subject: 'Ihr Messestand – Anfrage Kaffeemaschinen',
      body: `Sehr geehrte Damen und Herren,

auf der Gastro-Messe in München habe ich Ihren Stand besucht und mich für Ihre Profi-Kaffeemaschinen interessiert. Wir planen, für unser Hotel drei neue Geräte anzuschaffen.

Könnten Sie mir ein Angebot schicken? Mich interessieren auch die Lieferzeit, die Garantie und ob Sie eine Schulung für unser Personal anbieten.

Mit freundlichen Grüßen
Claudia Roth`,
    },
    addressee: 'Frau Roth',
    points: [
      'Bedanken Sie sich für den Besuch und das Interesse.',
      'Machen Sie ein Angebot mit Preis und möglichem Rabatt.',
      'Informieren Sie über Lieferzeit und Gewährleistung.',
      'Bieten Sie eine Schulung oder einen Vorführtermin an.',
    ],
  },
]

// ─── Forum threads ────────────────────────────────────────────────────────────

// Exam format (DTB B2): a company forum, ONE proposal, no bullet points.
// The points are only used for marking (Inhalt), not shown.
const FORUM_INSTRUCTION = 'In Ihrer Firma können sich alle Mitarbeiterinnen und Mitarbeiter in einem Forum miteinander über Neuigkeiten austauschen. Schreiben Sie einen Forumsbeitrag zu folgendem Thema.'
const FORUM_TASK_LINE = 'Begründen Sie Ihre Meinung und nennen Sie passende Beispiele. Gliedern Sie Ihren Text in sinnvolle Abschnitte.'
const FORUM_POINTS = [
  'Klare Meinung zum Vorschlag (dafür / dagegen / teilweise)',
  'Begründung mit Argumenten',
  'Passende Beispiele (aus dem Arbeitsalltag / eigene Erfahrung)',
  'Sinnvolle Gliederung: Einleitung – Hauptteil – Schluss',
]

const FORUMS = [
  { id: 'f1', title: 'Firmenhandy für alle', text: 'Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma sollen ein Firmenhandy bekommen, damit sie immer erreichbar sind – auch am Abend und an den Wochenenden. Privat dürfen sie das Handy auch nutzen.' },
  { id: 'f2', title: 'Kleiderordnung', text: 'Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma sollen einheitliche Kleidung tragen. Die Reinigungskosten soll aber jeder privat übernehmen.' },
  { id: 'f3', title: 'Großraumbüro', text: 'Die Einzelbüros in Ihrer Firma sollen abgeschafft werden. Alle Mitarbeiterinnen und Mitarbeiter sollen in Zukunft in einem Großraumbüro ohne feste Arbeitsplätze arbeiten.' },
  { id: 'f4', title: 'Homeoffice nur noch einmal pro Woche', text: 'Die Geschäftsleitung möchte, dass alle wieder mehr im Büro arbeiten. Homeoffice soll in Zukunft nur noch an einem Tag pro Woche erlaubt sein.' },
  { id: 'f5', title: 'Weiterbildung am Wochenende', text: 'Alle Mitarbeiterinnen und Mitarbeiter sollen jedes Jahr an zwei Schulungen teilnehmen. Die Firma bezahlt die Kurse, sie finden aber am Samstag statt.' },
  { id: 'f6', title: 'Gemeinsame Mittagspause', text: 'Alle Mitarbeiterinnen und Mitarbeiter sollen ihre Mittagspause zur gleichen Zeit machen, von 12 bis 13 Uhr. In dieser Zeit bleibt das Telefon unbesetzt.' },
  { id: 'f7', title: 'Prämien für gute Leistung', text: 'In Zukunft sollen nur die Mitarbeiterinnen und Mitarbeiter mit der besten Leistung eine jährliche Prämie bekommen. Die Bewertung macht die Führungskraft.' },
  { id: 'f8', title: 'Alle duzen sich', text: 'In Ihrer Firma sollen sich alle duzen – auch mit der Geschäftsleitung. So soll die Zusammenarbeit offener und schneller werden.' },
  { id: 'f9', title: 'Handyverbot in Besprechungen', text: 'In allen Besprechungen sollen private und dienstliche Handys in Zukunft ausgeschaltet in einer Kiste am Eingang bleiben.' },
  { id: 'f10', title: 'Firmenfahrräder statt Parkplätze', text: 'Die Firma möchte die Hälfte der Mitarbeiterparkplätze abschaffen. Dafür bekommen alle, die möchten, ein E-Bike, das sie auch privat nutzen dürfen.' },
]

// ─── Gemini ───────────────────────────────────────────────────────────────────

const LEVEL_RULES = `Write at a REALISTIC CEFR B2 level, like a strong B2 learner (not native-speaker / C1 style): clear paragraphs, varied but common vocabulary, B2 connectors (zwar … aber, einerseits … andererseits, deshalb, trotzdem, obwohl, außerdem, darüber hinaus), some subordinate clauses, occasional Passiv or Konjunktiv II where natural. Avoid rare idioms and very long nominal style.`

function taskText(mode, task) {
  if (mode === 'email') {
    return `TASK TYPE: Berufliche E-Mail (job context), register: ${task.type === 'formal' ? 'förmlich' : 'halbförmlich'}
Addressee: ${task.addressee}
INCOMING EMAIL:
From: ${task.incomingEmail.from}
Subject: ${task.incomingEmail.subject}
${task.incomingEmail.body}`
  }
  return `TASK TYPE: Forumsbeitrag in an internal company forum (reasoned opinion), register: neutral and polite, addressed to colleagues (a short greeting like "Liebe Kolleginnen und Kollegen" is fine)
Situation: ${FORUM_INSTRUCTION}
Topic: „${task.title}“ – ${task.text}
Task: ${FORUM_TASK_LINE}`
}

async function callGemini(text, temperature, maxOutputTokens) {
  if (!GEMINI_URL) throw new Error('no_api_key')
  const res = await fetch(GEMINI_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts: [{ text }] }], generationConfig: { temperature, maxOutputTokens } }),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.error?.message || `API error ${res.status}`)
  }
  const data = await res.json()
  const raw = data.candidates?.[0]?.content?.parts?.[0]?.text || ''
  return JSON.parse(raw.replace(/```json\n?|\n?```/g, '').trim())
}

function evaluate(mode, task, userText) {
  const isForum = mode === 'forum'
  const prompt = `You are an experienced telc examiner for "Deutsch-Test für den Beruf B2". Evaluate the candidate's text strictly at B2 level (45 points total).

${taskText(mode, task)}

REQUIRED POINTS (candidate must address all ${task.points.length}):
${task.points.map((p, i) => `${i + 1}. ${p}`).join('\n')}

Target length: about 150 words.

CANDIDATE'S TEXT:
${userText}

SCORING GUIDE:
1. INHALT — 15 points: score each required point 0–3 (3 = fully developed with reasons/examples, 2 = addressed but thin, 1 = barely, 0 = missing). If there are 4 points, scale the sum to 15 (sum × 15/12, rounded).
2. KOMMUNIKATIVE GESTALTUNG — 15 points, five criteria 0–3 each:
   ${isForum
     ? 'salutation = opening that introduces the topic (greeting to colleagues optional); structure = paragraphs with intro, arguments, conclusion; register = appropriate neutral, polite tone for colleagues; connectors = B2 connectors and argument structure; clarity = opinion is clear and well supported.'
     : 'salutation = correct Anrede and Gruß for the register; structure = clear paragraphs and a logical order; register = consistent professional tone (Sie/du as fitting); connectors = B2 connectors; clarity = purpose and requests are clear.'}
3. FORMALE RICHTIGKEIT — 15 points: grammar 0–5, vocabulary 0–5 (range and job-related vocabulary), spelling/punctuation 0–5.

Return ONLY valid JSON, no markdown:
{
  "inhalt": { "score": <0-15>, "points": [ {"point": "<exact point text>", "score": <0-3>, "comment": "<one sentence in English>"} ] },
  "kommunikation": { "score": <0-15>, "salutation": <0-3>, "structure": <0-3>, "register": <0-3>, "connectors": <0-3>, "clarity": <0-3>, "feedback": "<2-3 sentences in English>" },
  "genauigkeit": { "score": <0-15>, "grammar": <0-5>, "vocabulary": <0-5>, "spelling": <0-5>, "errors": ["<wrong → right: short explanation in English>"], "feedback": "<2-3 sentences in English>" },
  "total": <0-45>,
  "level": "<B1|B1+|B2-|B2|B2+|C1>",
  "summary": "<2-3 encouraging sentences in English>",
  "musterbrief": "<A complete model ${isForum ? 'forum post' : 'reply email'} IN GERMAN. ${LEVEL_RULES} It must cover ALL points, ${isForum ? 'have a short opening that introduces the topic, 2–3 paragraphs with arguments and examples, and a conclusion' : `open with a fitting Anrede for ${task.addressee} and end with a fitting Gruß`}, and be about 150 words. Use \\n for line breaks between paragraphs.>"
}`
  return callGemini(prompt, 0.1, 3000)
}

function generateTask(mode) {
  const prompt = mode === 'email'
    ? `You are a telc "Deutsch-Test für den Beruf B2" exam author. Create ONE new, original job-related email task: an incoming email the candidate receives at work, and 4 points for the reply.
Choose a realistic workplace situation (customers, suppliers, colleagues, boss, HR, training, complaints, orders, appointments, projects, trade fairs, shifts). Register: randomly förmlich OR halbförmlich.
The incoming email: 70–100 words, B2 level, realistic, with Anrede and Gruß.
Return ONLY valid JSON, no markdown:
{
  "type": "<formal|halbformal>",
  "title": "<German title, 1–3 words>",
  "instruction": "<one German sentence: who wrote and that the candidate must reply>",
  "incomingEmail": { "from": "<name and role, or company>", "subject": "<subject>", "body": "<email with \\n line breaks>" },
  "addressee": "<who to write back to, e.g. 'Frau Krüger' or the company name>",
  "points": ["<point 1>", "<point 2>", "<point 3>", "<point 4>"]
}`
    : `You are a telc "Deutsch-Test für den Beruf B2" exam author. Create ONE new, original "Forumsbeitrag" topic for an internal company forum: a debatable NEW RULE or PLAN of the company that affects all employees (like "Firmenhandy für alle" or "Kleiderordnung"). It should have clear pros and cons, and often a catch (e.g. "Die Kosten soll aber jeder selbst tragen").
The proposal text: 2 sentences, about 25–40 words, B2 level, starting like "Alle Mitarbeiterinnen und Mitarbeiter in Ihrer Firma sollen …".
Return ONLY valid JSON, no markdown:
{ "title": "<short German title in 1–4 words>", "text": "<the proposal>" }`
  return callGemini(prompt, 1.0, 1400).then(t => ({
    ...t,
    points: mode === 'forum' ? FORUM_POINTS : t.points,
    id: `gen-${Date.now()}`,
    generated: true,
  }))
}

// Vocabulary coach: separate call so a failure never blocks the marking.
// The B2 Vocab list is sent numbered; Gemini answers with numbers, which are
// checked against the list, so only real Vocab entries are shown as "from your list".
async function suggestVocab(mode, task, userText, cards) {
  if (!cards.length) return null
  const list = cards.map((c, i) => `${i}. ${c.word} — ${c.translation}`).join('\n')
  const prompt = `You are a German vocabulary coach for a B2 learner whose weak point is VOCABULARY. They wrote the text below for this exam task.

${taskText(mode, task)}

CANDIDATE'S TEXT:
${userText}

THE LEARNER'S OWN B2 VOCAB LIST (number. word — meaning):
${list}

Do four things:
1. "used": numbers of list words the candidate ALREADY used in the text (any inflected form). Max 10.
2. "fromModule": 5–8 words FROM THE LIST that would fit this task and text well but were NOT used. Prefer words that can replace a simple word in the text. For each give the list number, the simple wording it could replace (copied from the text, or "" if it adds a new idea), and one natural German sentence for THIS task that uses it.
3. "upgrades": 4–6 places where the text uses simple A2/B1 wording. Give the original (copied exactly), a B2 alternative, its English meaning, and the candidate's sentence rewritten with it.
4. "topicWords": 4–6 useful B2 words or collocations for this topic that are NOT in the list (nouns with article, verbs with preposition/case), with English and an example sentence.

All German must be correct. Return ONLY valid JSON, no markdown:
{
  "used": [<n>],
  "fromModule": [ {"n": <n>, "instead": "<text or empty>", "sentence": "<German>"} ],
  "upgrades": [ {"original": "<from text>", "better": "<B2 wording>", "en": "<English>", "sentence": "<rewritten sentence>"} ],
  "topicWords": [ {"word": "<German>", "en": "<English>", "sentence": "<German>"} ]
}`
  const raw = await callGemini(prompt, 0.3, 3000)
  const card = n => (Number.isInteger(n) && cards[n] ? cards[n] : null)
  const used = [...new Set(raw.used || [])].map(card).filter(Boolean)
  const usedIds = new Set(used.map(c => c.id))
  const seen = new Set()
  const fromModule = (raw.fromModule || [])
    .map(s => ({ ...s, card: card(s.n) }))
    .filter(s => s.card && !usedIds.has(s.card.id) && !seen.has(s.card.id) && seen.add(s.card.id))
    .map(({ card: c, instead, sentence }) => ({
      word: c.word, translation: c.translation, lessonTitle: c.lessonTitle, instead: instead || '', sentence: sentence || '',
    }))
  return {
    used: used.map(c => ({ word: c.word, translation: c.translation })),
    fromModule,
    upgrades: raw.upgrades || [],
    topicWords: raw.topicWords || [],
  }
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const forumTask = f => ({ ...f, points: FORUM_POINTS })

export default function B2Writing() {
  const { user } = useAuth()
  const { cards } = useNotes() // B2 words (this page only renders in B2)
  const day = Math.floor(Date.now() / 86400000)
  const todayKey = getTodayKey()
  const [mode, setMode] = useState(() => b2WritingModeForDay(day))
  const [text, setText] = useState('')
  const [feedback, setFeedback] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  const [genTask, setGenTask] = useState(null)
  const [generating, setGenerating] = useState(false)
  const [genError, setGenError] = useState(null)

  const list = mode === 'email' ? EMAILS : FORUMS.map(forumTask)
  const dailyTask = list[Math.floor(day / 2) % list.length]
  const task = genTask || dailyTask
  const docId = `b2_${mode}_${todayKey}`
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0

  // Load today's saved text for this section
  useEffect(() => {
    if (!user) return
    setLoading(true)
    setGenTask(null)
    getDoc(doc(db, 'users', user.uid, 'writing', docId))
      .then(snap => {
        const d = snap.exists() ? snap.data() : {}
        setText(d.text || '')
        setFeedback(d.result || null)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [user, docId])

  const submit = async () => {
    if (wordCount < 60) return
    setSubmitting(true)
    setError(null)
    try {
      const [marks, vocab] = await Promise.all([
        evaluate(mode, task, text),
        suggestVocab(mode, task, text, cards).catch(() => null),
      ])
      const result = { ...marks, vocab }
      setFeedback(result)
      const now = new Date().toISOString()
      await Promise.all([
        setDoc(doc(db, 'users', user.uid, 'writing', docId), {
          level: 'B2', mode, promptId: task.id, promptTitle: task.title, text, result, submittedAt: now,
        }),
        setDoc(doc(db, 'users', user.uid, 'sessions', todayKey),
          { [B2_WRITING_SESSION]: { completed: true, completedAt: now, mode } }, { merge: true }),
      ])
    } catch (e) {
      setError(e.message === 'no_api_key' ? 'api_key' : e.message)
    } finally {
      setSubmitting(false)
    }
  }

  const generate = async () => {
    setGenerating(true)
    setGenError(null)
    try {
      setGenTask(await generateTask(mode))
      setText('')
      setFeedback(null)
      setError(null)
    } catch (e) {
      setGenError(e.message === 'no_api_key' ? 'api_key' : e.message)
    } finally {
      setGenerating(false)
    }
  }

  const switchMode = m => {
    if (m === mode) return
    if (text.trim() && !feedback && !window.confirm('Your unsent text will be lost. Switch anyway?')) return
    setMode(m)
  }

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-10 py-8 sm:py-12">
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Schreiben B2</h1>
      <p className="text-base text-gray-500 mb-6">Deutsch für den Beruf · Berufliche E-Mail & Forumsbeitrag</p>

      {/* Section switch */}
      <div role="tablist" className="flex p-1 bg-gray-100 rounded-2xl mb-6 max-w-md">
        {[['email', 'Berufliche E-Mail'], ['forum', 'Forumsbeitrag']].map(([m, label]) => (
          <button
            key={m}
            role="tab"
            aria-selected={mode === m}
            onClick={() => switchMode(m)}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              mode === m ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            {label}
            {b2WritingModeForDay(day) === m && <span className="ml-1.5 text-xs font-medium text-indigo-400">heute</span>}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <span className="text-sm text-gray-500">{genTask ? 'AI-generated topic' : "Today's task"}</span>
            <div className="flex items-center gap-2">
              {genTask && !generating && (
                <button
                  onClick={() => { setGenTask(null); setText(''); setFeedback(null) }}
                  className="text-sm font-medium text-gray-500 hover:text-gray-700 px-3 py-2 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  Back to daily task
                </button>
              )}
              <button
                onClick={generate}
                disabled={generating || !GEMINI_API_KEY}
                className="flex items-center gap-2 text-sm font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-xl transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {generating
                  ? <><span className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />Generating …</>
                  : 'Generate new topic'}
              </button>
            </div>
          </div>

          {genError && <ErrorBox error={genError} prefix="Could not generate a topic" />}

          {mode === 'email' ? <EmailTask task={task} /> : <ForumTask task={task} />}

          {!feedback ? (
            <>
              <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
                <div className="flex items-center justify-between px-5 pt-4 pb-2 border-b border-gray-100">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
                    {mode === 'email' ? 'Ihre E-Mail' : 'Ihr Forumsbeitrag'}
                  </span>
                  <WordCount n={wordCount} />
                </div>
                <textarea
                  value={text}
                  onChange={e => setText(e.target.value)}
                  placeholder={mode === 'email'
                    ? 'Beginnen Sie Ihre E-Mail hier …\n\nAnrede · Bezug · alle 4 Punkte · Schluss · Gruß'
                    : 'Beginnen Sie Ihren Beitrag hier …\n\nEinleitung (Bezug zum Thema) · Meinung · Argumente & Beispiele · Fazit'}
                  className="w-full px-5 py-4 text-base text-gray-900 leading-relaxed resize-none focus:outline-none min-h-[340px]"
                />
              </div>

              {error && <ErrorBox error={error} prefix="Gemini error" />}

              <button
                onClick={submit}
                disabled={wordCount < 60 || submitting || !GEMINI_API_KEY}
                className="w-full py-4 bg-indigo-600 text-white text-base font-semibold rounded-2xl hover:bg-indigo-700 active:scale-[0.98] transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {submitting
                  ? <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />Gemini bewertet …</>
                  : 'Submit for AI Feedback'}
              </button>
            </>
          ) : (
            <FeedbackPanel
              feedback={feedback}
              text={text}
              passMark={PASS_MARK}
              extra={<VocabPanel vocab={feedback.vocab} />}
              kommLabels={mode === 'forum'
                ? ['Opening', 'Structure', 'Tone', 'Connectors', 'Argument']
                : ['Greeting', 'Structure', 'Register', 'Connectors', 'Clarity']}
              onReset={() => { setFeedback(null); setText('') }}
            />
          )}

          {feedback && <UpNext current="writing" className="mt-6" />}
        </div>
      )}

      <div className="mt-10 space-y-4">
        <ReferenceSection title="Redemittel: Berufliche E-Mail">
          <Redemittel groups={EMAIL_PHRASES} />
        </ReferenceSection>
        <ReferenceSection title="Redemittel: Forumsbeitrag">
          <Redemittel groups={FORUM_PHRASES} />
        </ReferenceSection>
      </div>
    </div>
  )
}

// ─── Task cards ───────────────────────────────────────────────────────────────

function TaskHeader({ label, badge }) {
  return (
    <div className="flex items-center justify-between px-6 py-3 bg-slate-50 border-b border-gray-100">
      <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{label}</span>
      {badge}
    </div>
  )
}

function Points({ points }) {
  return (
    <>
      <p className="text-sm font-semibold text-gray-500 mb-3">Schreiben Sie zu folgenden Punkten:</p>
      <ul className="space-y-2.5 mb-5">
        {points.map((p, i) => (
          <li key={i} className="flex gap-3 items-start">
            <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
            <span className="text-base text-gray-800 leading-relaxed">{p}</span>
          </li>
        ))}
      </ul>
    </>
  )
}

function EmailTask({ task }) {
  const formal = task.type === 'formal'
  return (
    <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
      <TaskHeader
        label="B2 Beruf · Schreiben · E-Mail"
        badge={
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${formal ? 'bg-indigo-100 text-indigo-700' : 'bg-amber-100 text-amber-700'}`}>
            {formal ? 'Förmlich' : 'Halbförmlich'}
          </span>
        }
      />
      <div className="px-6 pt-5 pb-6">
        <p className="text-base text-gray-800 leading-relaxed mb-5">{task.instruction}</p>
        <div className="bg-slate-50 border border-gray-200 rounded-2xl overflow-hidden mb-5">
          <div className="px-4 py-3 border-b border-gray-200 space-y-1">
            <div className="flex gap-2 text-sm">
              <span className="text-gray-500 w-14 flex-shrink-0">Von:</span>
              <span className="font-medium text-gray-800">{task.incomingEmail.from}</span>
            </div>
            <div className="flex gap-2 text-sm">
              <span className="text-gray-500 w-14 flex-shrink-0">Betreff:</span>
              <span className="font-medium text-gray-800">{task.incomingEmail.subject}</span>
            </div>
          </div>
          <p className="px-4 py-4 text-sm text-gray-700 leading-relaxed whitespace-pre-line">{task.incomingEmail.body}</p>
        </div>
        <Points points={task.points} />
        <p className="border-t border-dashed border-gray-200 pt-4 text-sm text-gray-500">
          Schreiben Sie <strong className="text-gray-700">{TARGET.label}</strong>. Achten Sie auf Anrede, Gruß und eine passende Reihenfolge der Punkte.
        </p>
      </div>
    </div>
  )
}

function ForumTask({ task }) {
  return (
    <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
      <TaskHeader
        label="B2 Beruf · Schreiben · Forumsbeitrag"
        badge={<span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-100 text-green-700">Meinung</span>}
      />
      <div className="px-6 pt-5 pb-6">
        <p className="text-base text-gray-800 leading-relaxed mb-3">{FORUM_INSTRUCTION}</p>
        <p className="text-base text-gray-800 leading-relaxed mb-5 italic">{FORUM_TASK_LINE}</p>
        <div className="border-2 border-gray-800 rounded-xl px-5 py-4 mb-5">
          <p className="text-base font-bold text-gray-900 mb-2">Thema: „{task.title}“</p>
          <p className="text-base text-gray-800 leading-relaxed">{task.text}</p>
        </div>
        <p className="border-t border-dashed border-gray-200 pt-4 text-sm text-gray-500">
          Schreiben Sie <strong className="text-gray-700">{TARGET.label}</strong>.
        </p>
      </div>
    </div>
  )
}

function WordCount({ n }) {
  const ok = n >= TARGET.min && n <= TARGET.max
  const cls = ok ? 'text-green-600' : n > TARGET.max ? 'text-red-500' : n > 0 ? 'text-amber-500' : 'text-gray-500'
  return (
    <span className={`text-xs font-semibold tabular-nums ${cls}`}>
      {n} Wörter{ok ? ' ✓' : n > 0 ? ' (Ziel: ~150)' : ''}
    </span>
  )
}

function ErrorBox({ error, prefix }) {
  if (error === 'api_key') {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-2xl px-5 py-4 text-sm text-amber-800">
        <strong>API key missing.</strong> Add <code className="bg-amber-100 px-1 rounded">VITE_GEMINI_API_KEY</code> to <code className="bg-amber-100 px-1 rounded">.env.local</code> and rebuild.
      </div>
    )
  }
  return (
    <div className="bg-red-50 border border-red-200 rounded-2xl px-5 py-4 text-sm text-red-700">
      {prefix}: {error}. Please try again.
    </div>
  )
}

// ─── Vocabulary feedback ──────────────────────────────────────────────────────

function VocabPanel({ vocab }) {
  if (!vocab) {
    return (
      <div className="bg-amber-50 rounded-3xl p-5 text-sm text-amber-800">
        No vocabulary tips for this text (the suggestion step failed). Submit again to retry.
      </div>
    )
  }
  const { used = [], fromModule = [], upgrades = [], topicWords = [] } = vocab
  return (
    <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
      <div className="px-6 py-4 bg-violet-50 border-b border-violet-100">
        <p className="text-sm font-bold text-violet-800">Wortschatz-Tipps — Vocabulary</p>
        <p className="text-xs text-violet-500">Your focus area. Words from your B2 Vocab list come first.</p>
      </div>
      <div className="px-6 py-5 space-y-6">
        {used.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Already used from your list ✓</p>
            <div className="flex flex-wrap gap-1.5">
              {used.map(u => (
                <span key={u.word} title={u.translation} className="text-xs bg-green-50 text-green-700 px-2.5 py-1 rounded-lg font-medium">{u.word}</span>
              ))}
            </div>
          </div>
        )}

        {fromModule.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">From your Vocab list — try these</p>
            <ul className="space-y-3">
              {fromModule.map(s => (
                <li key={s.word} className="bg-violet-50/60 rounded-2xl px-4 py-3">
                  <p className="text-sm">
                    <strong className="text-gray-900">{s.word}</strong>
                    <span className="text-gray-500"> — {s.translation}</span>
                  </p>
                  {s.instead && <p className="text-xs text-gray-500 mt-0.5">instead of „{s.instead}“</p>}
                  {s.sentence && <p className="text-sm text-gray-800 mt-1.5 italic">{s.sentence}</p>}
                </li>
              ))}
            </ul>
          </div>
        )}

        {upgrades.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Say it at B2 level</p>
            <ul className="space-y-3">
              {upgrades.map((u, i) => (
                <li key={i} className="border border-gray-100 rounded-2xl px-4 py-3">
                  <p className="text-sm">
                    <span className="text-red-500 line-through">{u.original}</span>
                    <span className="text-gray-400 mx-2">→</span>
                    <strong className="text-green-700">{u.better}</strong>
                    {u.en && <span className="text-gray-500"> ({u.en})</span>}
                  </p>
                  {u.sentence && <p className="text-sm text-gray-800 mt-1.5 italic">{u.sentence}</p>}
                </li>
              ))}
            </ul>
          </div>
        )}

        {topicWords.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">New B2 words for this topic</p>
            <ul className="space-y-2">
              {topicWords.map(w => (
                <li key={w.word} className="text-sm">
                  <strong className="text-gray-900">{w.word}</strong>
                  <span className="text-gray-500"> — {w.en}</span>
                  {w.sentence && <span className="block text-gray-700 italic">{w.sentence}</span>}
                </li>
              ))}
            </ul>
            <p className="text-xs text-gray-400 mt-2">Not in your Vocab list yet. Paste the ones you like into /addvocab to add them.</p>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Redemittel ───────────────────────────────────────────────────────────────

const EMAIL_PHRASES = [
  { label: 'Anrede & Gruß', items: ['Sehr geehrte Frau Krüger, / Sehr geehrter Herr Wendt,', 'Sehr geehrte Damen und Herren,', 'Liebe Frau Krüger, / Hallo Jan, (Kollegen)', 'Mit freundlichen Grüßen', 'Viele Grüße / Beste Grüße'] },
  { label: 'Einstieg & Bezug', items: ['vielen Dank für Ihre E-Mail vom …', 'bezüglich Ihrer Anfrage vom … möchte ich Ihnen Folgendes mitteilen:', 'ich beziehe mich auf unser Telefonat von gestern.', 'leider muss ich Ihnen mitteilen, dass …'] },
  { label: 'Bitten & Vorschläge', items: ['Ich wäre Ihnen dankbar, wenn Sie … könnten.', 'Könnten Sie mir bitte bis … mitteilen, ob …?', 'Ich schlage vor, dass wir …', 'Wie wäre es, wenn wir …?', 'Darf ich Sie bitten, …?'] },
  { label: 'Beschwerde & Entschuldigung', items: ['Wir bitten Sie, das Versehen zu entschuldigen.', 'Es tut uns sehr leid, dass …', 'Selbstverständlich ersetzen wir Ihnen …', 'Aus Kulanz bieten wir Ihnen … an.', 'Ich erwarte eine Lösung bis spätestens …'] },
  { label: 'Schluss', items: ['Für Rückfragen stehe ich Ihnen gern zur Verfügung.', 'Ich freue mich auf Ihre Rückmeldung.', 'Vielen Dank im Voraus für Ihre Unterstützung.', 'Geben Sie mir bitte Bescheid, ob …'] },
]

const FORUM_PHRASES = [
  { label: 'Einleitung', items: ['Hallo zusammen, / Liebe Kolleginnen und Kollegen,', 'Ich habe lange über die letzte E-Mail unserer Chefin nachgedacht.', 'Wie uns mitgeteilt wurde, sollen wir …', 'Dazu möchte ich meine Meinung äußern.'] },
  { label: 'Meinung', items: ['Meiner Meinung nach …', 'Ich bin der Ansicht / Überzeugung, dass …', 'Ich halte den Vorschlag für sinnvoll / problematisch, weil …', 'Ich bin (nicht) dafür, dass …', 'Zwar …, aber …', 'Die 3 Bs: Behauptung → Begründung → Beispiel'] },
  { label: 'Vor- & Nachteile', items: ['Einerseits …, andererseits …', 'Ein großer Vorteil ist, dass …', 'Dagegen spricht, dass …', 'Man darf aber nicht vergessen, dass …', 'So kann man keine klare Grenze zwischen Privat- und Berufsleben ziehen.'] },
  { label: 'Beispiele & Erfahrungen', items: ['Zum Beispiel / Beispielsweise …', 'Ich habe selbst die Erfahrung gemacht, dass …', 'In meinem Heimatland ist es üblich, dass …', 'Das sieht man zum Beispiel daran, dass …'] },
  { label: 'Fazit', items: ['Zusammenfassend kann man sagen, dass …', 'Alles in allem bin ich der Meinung, dass …', 'Deshalb würde ich vorschlagen, …', 'Es wäre gut, wenn wir feste Regeln für … hätten.', 'Wie seht ihr das? Eure Meinung interessiert mich.', 'Viele Grüße an alle'] },
]

function Redemittel({ groups }) {
  return (
    <div className="bg-white rounded-3xl shadow-sm p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
      {groups.map(g => (
        <div key={g.label}>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">{g.label}</p>
          <div className="space-y-1.5">
            {g.items.map(s => <p key={s} className="text-sm text-gray-700 bg-slate-50 rounded-lg px-3 py-1.5">{s}</p>)}
          </div>
        </div>
      ))}
    </div>
  )
}
