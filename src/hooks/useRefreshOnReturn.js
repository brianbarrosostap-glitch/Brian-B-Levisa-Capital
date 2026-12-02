import { useEffect, useRef } from 'react'

/**
 * Calls `refresh` when the user comes back to the portal after being away for
 * at least `minAwayMs` (another browser tab, another app, a download popup…).
 * A quick switch away and back does nothing, so screens don't reload on every
 * tab change. `refresh` should update quietly (keep the rows on screen).
 */
export function useRefreshOnReturn(refresh, minAwayMs = 120000) {
  const fnRef = useRef(refresh)
  useEffect(() => { fnRef.current = refresh })

  useEffect(() => {
    let awaySince = document.hidden ? Date.now() : null
    const leave = () => { if (awaySince == null) awaySince = Date.now() }
    const back = () => {
      // focus + visibilitychange both fire on return — only the first one counts.
      if (awaySince != null && Date.now() - awaySince >= minAwayMs) fnRef.current()
      awaySince = null
    }
    const onVis = () => (document.hidden ? leave() : back())
    window.addEventListener('blur', leave)
    window.addEventListener('focus', back)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      window.removeEventListener('blur', leave)
      window.removeEventListener('focus', back)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [minAwayMs])
}
