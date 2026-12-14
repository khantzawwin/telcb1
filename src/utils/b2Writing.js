// Shared by the B2 Writing page and Home's plan (kept here to avoid an import cycle).
export const B2_WRITING_SESSION = 'b2_writing'

// Today's section alternates: even days → Berufliche E-Mail, odd days → Forumsbeitrag.
export const b2WritingModeForDay = (day = Math.floor(Date.now() / 86400000)) => (day % 2 === 0 ? 'email' : 'forum')
