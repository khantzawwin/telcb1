import { useEffect, useState } from 'react'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../firebase'
import { isDueForReview } from './srs'
import { VERB_PREPS } from './verbPrep'

export const VERB_PREP_DOC = 'verbPrepProgress'
export const VERB_PREP_SESSION = 'b2_verbprep'
export const NEW_PER_DAY = 8
export const MAX_SESSION = 20

// Due + new verb/preposition pairs for the daily trainer (shown on Home).
export function useVerbPrepStats(user) {
  const [stats, setStats] = useState({ due: 0, new: 0, learned: 0, mastered: 0, total: VERB_PREPS.length, loading: true })

  useEffect(() => {
    if (!user) return
    getDoc(doc(db, 'users', user.uid, 'meta', VERB_PREP_DOC))
      .then(snap => setStats({ ...countStats(snap.exists() ? snap.data() : {}), loading: false }))
      .catch(() => setStats(s => ({ ...s, loading: false })))
  }, [user])

  return stats
}

export function countStats(progress) {
  let due = 0, fresh = 0, mastered = 0
  for (const v of VERB_PREPS) {
    const p = progress[v.id]
    if (!p) fresh++
    else {
      if (isDueForReview(p)) due++
      if (p.interval >= 21) mastered++
    }
  }
  return { due, new: Math.min(fresh, NEW_PER_DAY), unseen: fresh, learned: VERB_PREPS.length - fresh, mastered, total: VERB_PREPS.length }
}
