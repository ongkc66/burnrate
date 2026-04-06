import { type RoleKey } from '../types/meeting'

interface StepperProps {
  value: number
  onChange: (key: RoleKey, delta: number) => void
  roleKey: RoleKey
}

export function Stepper({ value, onChange, roleKey }: StepperProps) {
  return (
    <div className="stepper">
      <button
        type="button"
        onClick={() => value > 0 && onChange(roleKey, -1)}
        className={`stepper-btn ${value === 0 ? 'disabled' : ''}`}
        aria-label="Decrease"
      >
        −
      </button>
      <div className={`stepper-val ${value === 0 ? 'zero' : ''}`}>
        {value}
      </div>
      <button
        type="button"
        onClick={() => onChange(roleKey, 1)}
        className="stepper-btn"
        aria-label="Increase"
      >
        +
      </button>
    </div>
  )
}
