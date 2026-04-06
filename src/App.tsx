import { useState, useCallback } from 'react'
import { SetupScreen } from './components/SetupScreen'
import { TimerScreen } from './components/TimerScreen'
import { SummaryScreen } from './components/SummaryScreen'
import { useTimer } from './hooks/useTimer'
import { useDarkMode } from './hooks/useDarkMode'
import {
  type Screen,
  type RolesState,
  type MeetingResult,
  createInitialRoles,
  getCostPerSecond,
} from './types/meeting'

function App() {
  const [screen, setScreen] = useState<Screen>('setup')
  const [roles, setRoles] = useState<RolesState>(createInitialRoles)
  const [result, setResult] = useState<MeetingResult | null>(null)
  const { elapsed, start, stop } = useTimer()
  const { dark, toggle: toggleDark } = useDarkMode()

  const handleStart = useCallback(() => {
    start()
    setScreen('timer')
  }, [start])

  const handleEnd = useCallback(() => {
    stop()
    const costPerSec = getCostPerSecond(roles)
    const totalCost = elapsed * costPerSec
    setResult({
      totalCost,
      elapsedSeconds: elapsed,
      roles: { ...roles },
    })
    setScreen('summary')
  }, [stop, roles, elapsed])

  const handleRestart = useCallback(() => {
    setResult(null)
    setRoles(createInitialRoles())
    setScreen('setup')
  }, [])

  return (
    <>
      {screen === 'setup' && (
        <SetupScreen
          roles={roles}
          onRolesChange={setRoles}
          onStart={handleStart}
          dark={dark}
          onToggleDark={toggleDark}
        />
      )}
      {screen === 'timer' && (
        <TimerScreen
          roles={roles}
          elapsed={elapsed}
          onEnd={handleEnd}
        />
      )}
      {screen === 'summary' && result && (
        <SummaryScreen
          result={result}
          onRestart={handleRestart}
        />
      )}
    </>
  )
}

export default App
