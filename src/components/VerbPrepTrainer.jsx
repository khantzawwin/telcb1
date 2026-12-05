import { useEffect, useState } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from '../firebase'
import { useAuth } from '../contexts/AuthContext'
import { calculateNextReview, isDueForReview, getTodayKey } from '../utils/srs'
import { VERB_PREPS, NEW_ORDER, optionsFor } from '../utils/verbPrep'
import { countStats, VERB_PREP_DOC, VERB_PREP_SESSION, NEW_PER_DAY, MAX_SESSION } from '../utils/useVerbPrepStats'
import UpNext from './UpNext'

function pickStyle(opt, picked, answer, locked) {
  if (!locked) return 'bg-gray-50 text-gray-700 border border-gray-200 hover:bg-gray-100'
  if (opt === answer && picked === answer) return 'bg-green-50 text-green-700 border border-green-300 font-semibold'
  if (opt === picked) return 'bg-red-50 text-red-600 border border-red-300'
  if (opt === answer) return 'bg-green-50/50 text-green-700 border border-green-200'
  return 'bg-gray-50 text-gray-400 border border-gray-100'
}

// Daily spaced-repetition trainer for Verben mit Präpositionen.
// Due pairs first, then up to NEW_PER_DAY new ones (in worksheet order, group by group).
// First answer in a session rates the pair (right → Good, wrong → Again);
// wrong pairs come back at the end of the session until answered correctly.

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function pickSession(progress) {
  const due = VERB_PREPS.filter(v => progress[v.id] && isDueForReview(progress[v.id]))
    .sort((a, b) => progress[a.id].nextReview.localeCompare(progress[b.id].nextReview))
  const fresh = NEW_ORDER.filter(v => !progress[v.id]).slice(0, NEW_PER_DAY)
  return shuffle([...due.slice(0, MAX_SESSION - fresh.length), ...fresh]).map(withOptions)
}

const withOptions = v => ({ ...v, options: optionsFor(v) })

export default function VerbPrepTrainer() {
  const { user } = useAuth()
  const [progress, setProgress] = useState(null)
  const [queue, setQueue] = useState([])
  const [index, setIndex] = useState(0)
  const [prepPick, setPrepPick] = useState(null) // step 1
  const [casePick, setCasePick] = useState(null) // step 2
  const [rated, setRated] = useState({}) // id → first answer correct?
  const [started, setStarted] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!user) return
    getDoc(doc(db, 'users', user.uid, 'meta', VERB_PREP_DOC))
      .then(snap => setProgress(snap.exists() ? snap.data() : {}))
      .catch(() => setProgress({}))
  }, [user])

  if (!progress) return <div className="h-40 flex items-center justify-center text-gray-400">…</div>

  const stats = countStats(progress)
  const start = (extra = false) => {
    const q = extra ? shuffle(VERB_PREPS.filter(v => progress[v.id])).slice(0, 12).map(withOptions) : pickSession(progress)
    setQueue(q); setIndex(0); setPrepPick(null); setCasePick(null); setRated({}); setDone(false); setStarted(true)
  }

  if (!started) {
    const ready = Math.min(stats.due + stats.new, MAX_SESSION)
    return (
      <div className="bg-indigo-600 rounded-3xl p-6 sm:p-7 text-white">
        <p className="text-indigo-200 text-sm font-semibold uppercase tracking-widest mb-1">Täglicher Trainer</p>
        <h3 className="text-2xl font-bold mb-1">{ready ? `${ready} Verben heute` : 'Für heute alles wiederholt ✓'}</h3>
        <p className="text-indigo-200 text-sm mb-4">
          {stats.due} fällig · {stats.new} neu · {stats.learned}/{stats.total} gelernt · {stats.mastered} sicher (≥ 3 Wochen)
        </p>
        <div className="w-full bg-indigo-500/60 rounded-full h-2 mb-5">
          <div className="bg-white h-2 rounded-full transition-all" style={{ width: `${(stats.learned / stats.total) * 100}%` }} />
        </div>
        {ready > 0 ? (
          <button onClick={() => start(false)} className="bg-white text-indigo-700 font-semibold text-base px-6 py-3 rounded-2xl hover:bg-indigo-50 active:scale-95 transition-all">
            Start →
          </button>
        ) : stats.learned > 0 && (
          <button onClick={() => start(true)} className="text-indigo-100 text-sm font-medium hover:text-white py-2">
            Extra üben (12 zufällige) →
          </button>
        )}
      </div>
    )
  }

  if (done) {
    const total = Object.keys(rated).length
    const right = Object.values(rated).filter(Boolean).length
    return (
      <div className="bg-white rounded-3xl shadow-sm p-8 text-center">
        <div className={`text-5xl font-bold mb-2 ${right / total >= 0.7 ? 'text-green-600' : 'text-amber-500'}`}>{right}/{total}</div>
        <p className="text-gray-500 mb-1">beim ersten Versuch richtig</p>
        <p className="text-sm text-gray-500 mb-6">
          Falsche Verben kommen morgen wieder, richtige erst in ein paar Tagen. Morgen geht es weiter!
        </p>
        <button onClick={() => { setStarted(false) }} className="px-8 py-3 bg-gray-100 text-gray-700 font-semibold rounded-2xl hover:bg-gray-200">
          Fertig
        </button>
        <UpNext current="verbprep" className="mt-6 text-left" />
      </div>
    )
  }

  const item = queue[index]
  const prepWrong = prepPick !== null && prepPick !== item.prep
  const answered = prepWrong || casePick !== null
  const correct = answered && !prepWrong && casePick === item.kasus
  const isRepeat = item.id in rated

  const choosePrep = (p) => {
    if (prepPick !== null) return
    setPrepPick(p)
    if (p !== item.prep) finish(false)
  }
  const chooseCase = (k) => {
    if (casePick !== null) return
    setCasePick(k)
    finish(k === item.kasus)
  }

  const finish = (ok) => {
    if (!isRepeat) {
      setRated(r => ({ ...r, [item.id]: ok }))
      const next = calculateNextReview(progress[item.id] || {}, ok ? 2 : 0)
      setProgress(p => ({ ...p, [item.id]: next }))
      setDoc(doc(db, 'users', user.uid, 'meta', VERB_PREP_DOC), { [item.id]: next }, { merge: true }).catch(() => {})
    }
    // Wrong → once more at the end of this session
    if (!ok) setQueue(q => [...q, withOptions(item)])
  }

  const next = () => {
    if (index + 1 >= queue.length) {
      setDone(true)
      setDoc(doc(db, 'users', user.uid, 'sessions', getTodayKey()),
        { [VERB_PREP_SESSION]: { completed: true, completedAt: new Date().toISOString() } }, { merge: true }).catch(() => {})
    } else { setIndex(i => i + 1); setPrepPick(null); setCasePick(null) }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>{isRepeat && <span className="font-semibold text-amber-600">Noch einmal · </span>}{index + 1} / {queue.length}</span>
        <span>{Object.values(rated).filter(Boolean).length} richtig</span>
      </div>
      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full bg-indigo-400 rounded-full transition-all" style={{ width: `${(index / queue.length) * 100}%` }} />
      </div>

      <div className="bg-white rounded-3xl shadow-sm p-6">
        <p className="text-sm text-gray-500 mb-1">{item.en}</p>
        <p className="text-3xl font-bold text-gray-900 mb-6">{item.verb} <span className="text-gray-300">___</span></p>

        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">1 · Präposition</p>
        <div className="grid grid-cols-4 gap-2 mb-5">
          {item.options.map(p => (
            <button key={p} onClick={() => choosePrep(p)} disabled={prepPick !== null}
              className={`py-3 rounded-2xl text-base font-medium transition-all ${pickStyle(p, prepPick, item.prep, prepPick !== null)}`}>
              {p}
            </button>
          ))}
        </div>

        {prepPick === item.prep && (
          <>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">2 · Kasus</p>
            <div className="grid grid-cols-2 gap-3 mb-5">
              {[['Akk', 'Akkusativ'], ['Dat', 'Dativ']].map(([k, name]) => (
                <button key={k} onClick={() => chooseCase(k)} disabled={casePick !== null}
                  className={`py-3 rounded-2xl text-base font-medium transition-all ${pickStyle(k, casePick, item.kasus, casePick !== null)}`}>
                  {item.prep} + {name}
                </button>
              ))}
            </div>
          </>
        )}

        {answered && (
          <div className={`rounded-2xl p-4 mb-4 ${correct ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            <p className={`text-xs font-bold uppercase tracking-widest mb-2 ${correct ? 'text-green-600' : 'text-red-500'}`}>
              {correct ? 'Richtig' : `Richtig: ${item.verb} ${item.answer}`}
            </p>
            <p className="text-base text-gray-800 italic">
              {item.de.split(/\[|\]/).map((part, i) => i % 2 ? <strong key={i} className="not-italic text-indigo-700">{part}</strong> : part)}
            </p>
            <p className="text-sm text-gray-500 mt-1">{item.deEn}</p>
            <p className="text-xs text-gray-500 mt-2">Tipp: Sag den Satz einmal laut.</p>
          </div>
        )}

        <button
          onClick={answered ? next : undefined}
          disabled={!answered}
          className={`w-full py-3.5 rounded-2xl text-base font-semibold transition-all ${answered ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-gray-100 text-gray-300 cursor-not-allowed'}`}
        >
          {index + 1 >= queue.length ? 'Ergebnis' : 'Weiter'}
        </button>
      </div>
    </div>
  )
}
