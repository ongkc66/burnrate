import {
  type MeetingResult,
  ROLE_KEYS,
  getTotalPeople,
  formatTime,
  getPerspective,
} from '../types/meeting'

interface SummaryScreenProps {
  result: MeetingResult
  onRestart: () => void
}

export function SummaryScreen({ result, onRestart }: SummaryScreenProps) {
  const { totalCost, elapsedSeconds, roles } = result
  const totalPeople = getTotalPeople(roles)
  const perPerson = totalPeople > 0 ? totalCost / totalPeople : 0
  const perMinute = elapsedSeconds > 0 ? totalCost / (elapsedSeconds / 60) : 0
  const perspective = getPerspective(totalCost)
  const minutes = Math.round(elapsedSeconds / 60)

  const handleCopy = () => {
    const breakdown = ROLE_KEYS
      .filter((k) => roles[k].count > 0)
      .map((k) => `${roles[k].count} ${roles[k].label} ($${roles[k].rate}/hr)`)
      .join(', ')

    const text = [
      `Meeting Cost Summary`,
      `Total: $${totalCost.toFixed(2)}`,
      `Duration: ${formatTime(elapsedSeconds)}`,
      `Attendees: ${totalPeople} (${breakdown})`,
      `Per person: $${perPerson.toFixed(2)}`,
      `Per minute: $${perMinute.toFixed(2)}`,
      ``,
      `That's about the same as ${perspective}.`,
    ].join('\n')

    navigator.clipboard.writeText(text)
  }

  return (
    <div className="page">
      {/* Done badge */}
      <div className="done-badge">Meeting Ended</div>

      {/* Total */}
      <div className="total-section">
        <div className="total-label">Total cost</div>
        <div className="total-amount">
          ${totalCost.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
        </div>
        <div className="total-duration">
          {minutes} {minutes === 1 ? 'minute' : 'minutes'} with {totalPeople} {totalPeople === 1 ? 'person' : 'people'}
        </div>
      </div>

      {/* Stats row */}
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-value">${Math.round(perPerson)}</div>
          <div className="stat-label">Per Person</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">${perMinute.toFixed(2)}</div>
          <div className="stat-label">Per Minute</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{totalPeople}</div>
          <div className="stat-label">Attendees</div>
        </div>
      </div>

      {/* Perspective card */}
      <div className="perspective-card">
        <div className="perspective-icon">💡</div>
        <div className="perspective-text">
          This meeting cost the same as
          <br />
          <span className="perspective-highlight">{perspective}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="actions">
        <button type="button" onClick={onRestart} className="btn-primary" style={{ marginTop: 0 }}>
          Start New Meeting
        </button>
        <button type="button" onClick={handleCopy} className="btn-secondary">
          Copy Summary
        </button>
      </div>
    </div>
  )
}
