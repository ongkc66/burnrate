import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * High-precision timer using performance.now() and requestAnimationFrame.
 * Returns elapsed seconds with smooth updates at display refresh rate.
 */
export function useTimer() {
  const [elapsed, setElapsed] = useState(0)
  const [running, setRunning] = useState(false)
  const startTimeRef = useRef(0)
  const rafRef = useRef(0)

  const tick = useCallback(() => {
    const now = performance.now()
    setElapsed((now - startTimeRef.current) / 1000)
    rafRef.current = requestAnimationFrame(tick)
  }, [])

  const start = useCallback(() => {
    startTimeRef.current = performance.now()
    setElapsed(0)
    setRunning(true)
  }, [])

  const stop = useCallback(() => {
    setRunning(false)
    cancelAnimationFrame(rafRef.current)
  }, [])

  useEffect(() => {
    if (running) {
      rafRef.current = requestAnimationFrame(tick)
    }
    return () => cancelAnimationFrame(rafRef.current)
  }, [running, tick])

  return { elapsed, running, start, stop }
}
