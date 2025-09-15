import { useEffect, useRef, useState } from 'react'

export function useScrollDirection({ threshold = 8, throttleMs = 100 } = {}) {
  const [dir, setDir] = useState<'up' | 'down' | 'none'>('none')
  const lastY = useRef(0)
  const ticking = useRef(false)
  const lastSet = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const diff = y - lastY.current
      const now = Date.now()
      // If scrolling up even slightly, reveal header immediately.
      if (diff < 0) {
        setDir('up')
        lastY.current = y
        lastSet.current = now
        return
      }
      // For downward scroll, apply threshold and throttle for smoother hide.
      if (Math.abs(diff) < threshold) return
      if (ticking.current) return
      if (now - lastSet.current < throttleMs) return
      ticking.current = true
      window.requestAnimationFrame(() => {
        setDir('down')
        lastY.current = y
        lastSet.current = now
        ticking.current = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold, throttleMs])

  return dir
}
