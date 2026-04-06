import { useState } from 'react'
import { Stepper } from './Stepper'
import { SettingsSheet } from './SettingsSheet'
import {
  type RolesState,
  type RoleKey,
  ROLE_KEYS,
  getTotalPeople,
  getTotalHourlyRate,
} from '../types/meeting'

interface SetupScreenProps {
  roles: RolesState
  onRolesChange: (roles: RolesState) => void
  onStart: () => void
  dark: boolean
  onToggleDark: () => void
}

export function SetupScreen({ roles, onRolesChange, onStart, dark, onToggleDark }: SetupScreenProps) {
  const [settingsOpen, setSettingsOpen] = useState(false)

  const totalPeople = getTotalPeople(roles)
  const totalRate = getTotalHourlyRate(roles)
  const perMin = (totalRate / 60).toFixed(2)

  const handleAdjust = (key: RoleKey, delta: number) => {
    const current = roles[key].count
    const next = Math.max(0, Math.min(20, current + delta))
    if (next === current) return
    onRolesChange({
      ...roles,
      [key]: { ...roles[key], count: next },
    })
  }

  const handleApplyRates = (newRates: Record<RoleKey, number>) => {
    const updated = { ...roles }
    ROLE_KEYS.forEach((k) => {
      updated[k] = { ...updated[k], rate: newRates[k] }
    })
    onRolesChange(updated)
  }

  const breakdown = ROLE_KEYS
    .filter((k) => roles[k].count > 0)
    .map((k) => `${roles[k].count} ${k === 'exec' ? 'exec' : k}`)
    .join(', ')

  return (
    <div className="page">
      {/* Top bar */}
      <div className="top-bar">
        <button
          type="button"
          onClick={onToggleDark}
          className="icon-btn"
          aria-label="Toggle dark mode"
        >
          {dark ? '☀' : '☾'}
        </button>
        <button
          type="button"
          onClick={() => setSettingsOpen(true)}
          className="icon-btn"
          aria-label="Settings"
        >
          ⚙
        </button>
      </div>

      {/* Brand */}
      <div className="brand">
        <div className="brand-name">Burnrate</div>
        <div className="brand-tagline">
          See what this meeting<br />really costs.
        </div>
      </div>

      {/* Card */}
      <div className="card">
        <div className="card-header">Who's in the room?</div>

        {ROLE_KEYS.map((key) => (
          <div key={key} className="role-row">
            <div className="role-info">
              <span className="role-name">{roles[key].label}</span>
              <span className="role-rate">${roles[key].rate}/hr</span>
            </div>
            <Stepper value={roles[key].count} onChange={handleAdjust} roleKey={key} />
          </div>
        ))}
      </div>

      {/* Start button */}
      <button
        type="button"
        onClick={totalPeople > 0 ? onStart : undefined}
        className={`btn-primary ${totalPeople === 0 ? 'disabled' : ''}`}
      >
        Start Meeting
      </button>

      {/* Preview */}
      <div className="preview">
        {totalPeople > 0 && (
          <>
            <strong>{totalPeople} {totalPeople === 1 ? 'person' : 'people'}</strong>
            {' '}({breakdown})
            <br />
            Burning <strong>${perMin}</strong> per minute
          </>
        )}
      </div>

      {/* Settings Sheet */}
      <SettingsSheet
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        roles={roles}
        onApply={handleApplyRates}
      />
    </div>
  )
}
