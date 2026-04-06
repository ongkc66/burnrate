import { useEffect, useRef, useState } from 'react'
import {
  type RolesState,
  getTotalPeople,
  getTotalHourlyRate,
  getCostPerSecond,
  formatTime,
} from '../types/meeting'

interface TimerScreenProps {
  roles: RolesState
  elapsed: number
  onEnd: () => void
}

export function TimerScreen({ roles, elapsed, onEnd }: TimerScreenProps) {
  const totalPeople = getTotalPeople(roles)
  const totalRate = getTotalHourlyRate(roles)
  const costPerSec = getCostPerSecond(roles)
  const cost = elapsed * costPerSec
  const perMin = (totalRate / 60).toFixed(2)

  const wholeDollars = Math.floor(cost)
  const cents = Math.floor((cost - wholeDollars) * 100)

  const lastDollarRef = useRef(0)
  const [ticks, setTicks] = useState<number[]>([])

  useEffect(() => {
    if (wholeDollars > lastDollarRef.current && wholeDollars > 0) {
      lastDollarRef.current = wholeDollars
      const id = Date.now()
      setTicks((prev) => [...prev, id])
      setTimeout(() => {
        setTicks((prev) => prev.filter((t) => t !== id))
      }, 1500)
    }
  }, [wholeDollars])

  const progressPercent = Math.min((elapsed / 3600) * 100, 100)

  return (
    <div className="page">
      {/* Live badge */}
      <div className="live-badge">
        <span className="live-dot" />
        Meeting in progress
      </div>

      {/* Cost display */}
      <div className="cost-display">
        <span className="cost-currency">$</span>
        <span className="cost-dollars">{wholeDollars.toLocaleString()}</span>
        <span className="cost-cents">.{String(cents).padStart(2, '0')}</span>

        {/* Float ticks */}
        {ticks.map((id) => (
          <span
            key={id}
            className="dollar-tick"
            style={{ right: '-2rem', top: '0.5rem' }}
          >
            +$1
          </span>
        ))}
      </div>

      {/* Elapsed time */}
      <div className="elapsed">{formatTime(elapsed)}</div>

      {/* Meta */}
      <div className="meta">
        <span>{totalPeople} {totalPeople === 1 ? 'person' : 'people'}</span>
        <span className="meta-dot" />
        <span>${perMin}/min</span>
      </div>

      {/* End button */}
      <button type="button" onClick={onEnd} className="btn-end">
        End Meeting
      </button>

      {/* Bottom progress bar */}
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
      </div>
    </div>
  )
}
