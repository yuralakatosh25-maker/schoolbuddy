import { useCallback, useEffect, useState } from 'react'

// Прототип SchoolBuddy Plus: справжньої оплати ще немає, тому стан
// зберігається лише в цьому браузері (окремо для кожного акаунта)
export const PLUS_PRICE = 199
const key = (userId) => `sb.plus.${userId}`
const EVENT = 'sb-plus-change'

function read(userId) {
  try {
    const raw = localStorage.getItem(key(userId))
    if (!raw) return null
    const v = JSON.parse(raw)
    return v && new Date(v.until) > new Date() ? v : null
  } catch { return null }
}

export function usePlus(userId) {
  const [plus, setPlus] = useState(() => read(userId))

  useEffect(() => {
    const sync = () => setPlus(read(userId))
    window.addEventListener(EVENT, sync)
    window.addEventListener('storage', sync)
    return () => { window.removeEventListener(EVENT, sync); window.removeEventListener('storage', sync) }
  }, [userId])

  const activate = useCallback(() => {
    const until = new Date()
    until.setFullYear(until.getFullYear() + 1)
    try { localStorage.setItem(key(userId), JSON.stringify({ since: new Date().toISOString(), until: until.toISOString() })) } catch { /* ignore */ }
    window.dispatchEvent(new Event(EVENT))
  }, [userId])

  const cancel = useCallback(() => {
    try { localStorage.removeItem(key(userId)) } catch { /* ignore */ }
    window.dispatchEvent(new Event(EVENT))
  }, [userId])

  return { plus, active: !!plus, activate, cancel }
}
