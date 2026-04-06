import { useState, useEffect } from 'react'
import {
  type RolesState,
  type RoleKey,
  ROLE_KEYS,
  DEFAULT_RATES,
} from '../types/meeting'

interface SettingsSheetProps {
  open: boolean
  onClose: () => void
  roles: RolesState
  onApply: (newRates: Record<RoleKey, number>) => void
}

export function SettingsSheet({ open, onClose, roles, onApply }: SettingsSheetProps) {
  const [rates, setRates] = useState<Record<RoleKey, string>>(() => {
    const r = {} as Record<RoleKey, string>
    ROLE_KEYS.forEach((k) => { r[k] = String(roles[k].rate) })
    return r
  })

  // Sync when sheet opens
  useEffect(() => {
    if (open) {
      const r = {} as Record<RoleKey, string>
      ROLE_KEYS.forEach((k) => { r[k] = String(roles[k].rate) })
      setRates(r)
    }
  }, [open, roles])

  const handleChange = (key: RoleKey, value: string) => {
    setRates((prev) => ({ ...prev, [key]: value }))
  }

  const handleApply = () => {
    const parsed = {} as Record<RoleKey, number>
    ROLE_KEYS.forEach((k) => {
      const v = parseInt(rates[k]) || DEFAULT_RATES[k]
      parsed[k] = Math.max(1, Math.min(999, v))
    })
    onApply(parsed)
    onClose()
  }

  const handleReset = () => {
    const r = {} as Record<RoleKey, string>
    ROLE_KEYS.forEach((k) => { r[k] = String(DEFAULT_RATES[k]) })
    setRates(r)
  }

  return (
    <>
      <div
        className={`sheet-overlay ${open ? 'visible' : ''}`}
        onClick={onClose}
      />

      <div className={`sheet ${open ? 'visible' : ''}`}>
        <div className="sheet-handle" />

        <div className="sheet-title">Hourly Rates</div>
        <div className="sheet-subtitle">Customize the rates to match your team.</div>

        {ROLE_KEYS.map((key) => (
          <div key={key} className="rate-row">
            <span className="rate-label">{roles[key].label}</span>
            <div className="rate-input-wrap">
              <span className="rate-currency">$</span>
              <input
                type="number"
                min="1"
                max="999"
                value={rates[key]}
                onChange={(e) => handleChange(key, e.target.value)}
                className="rate-input"
              />
              <span className="rate-unit">/hr</span>
            </div>
          </div>
        ))}

        <div className="sheet-actions">
          <button type="button" onClick={handleReset} className="sheet-btn-reset">
            Reset Defaults
          </button>
          <button type="button" onClick={handleApply} className="sheet-btn-done">
            Done
          </button>
        </div>
      </div>
    </>
  )
}
