export type RoleKey = 'junior' | 'mid' | 'senior' | 'exec'

export interface RoleConfig {
  label: string
  rate: number
  count: number
}

export type RolesState = Record<RoleKey, RoleConfig>

export type Screen = 'setup' | 'timer' | 'summary'

export interface MeetingResult {
  totalCost: number
  elapsedSeconds: number
  roles: RolesState
}

export const DEFAULT_RATES: Record<RoleKey, number> = {
  junior: 35,
  mid: 65,
  senior: 95,
  exec: 150,
}

export const ROLE_LABELS: Record<RoleKey, string> = {
  junior: 'Junior',
  mid: 'Mid-Level',
  senior: 'Senior',
  exec: 'Executive',
}

export const ROLE_KEYS: RoleKey[] = ['junior', 'mid', 'senior', 'exec']

export function createInitialRoles(): RolesState {
  return {
    junior: { label: ROLE_LABELS.junior, rate: DEFAULT_RATES.junior, count: 0 },
    mid: { label: ROLE_LABELS.mid, rate: DEFAULT_RATES.mid, count: 0 },
    senior: { label: ROLE_LABELS.senior, rate: DEFAULT_RATES.senior, count: 0 },
    exec: { label: ROLE_LABELS.exec, rate: DEFAULT_RATES.exec, count: 0 },
  }
}

export function getTotalPeople(roles: RolesState): number {
  return ROLE_KEYS.reduce((sum, key) => sum + roles[key].count, 0)
}

export function getTotalHourlyRate(roles: RolesState): number {
  return ROLE_KEYS.reduce((sum, key) => sum + roles[key].count * roles[key].rate, 0)
}

export function getCostPerSecond(roles: RolesState): number {
  return getTotalHourlyRate(roles) / 3600
}

export function formatCurrency(amount: number): string {
  return amount.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
}

export function formatTime(totalSeconds: number): string {
  const h = String(Math.floor(totalSeconds / 3600)).padStart(2, '0')
  const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0')
  const s = String(Math.floor(totalSeconds % 60)).padStart(2, '0')
  return `${h}:${m}:${s}`
}

/** Fun perspective comparisons based on cost */
export function getPerspective(cost: number): string {
  if (cost < 10) return "a fancy coffee"
  if (cost < 30) return "a nice lunch"
  if (cost < 75) return "a month of Netflix"
  if (cost < 150) return "a pair of AirPods"
  if (cost < 300) return "a month of gym membership"
  if (cost < 500) return "a round-trip flight (budget)"
  if (cost < 800) return "a new iPhone"
  if (cost < 1200) return "2 months of your team's Figma subscription"
  if (cost < 2000) return "a designer's weekly salary"
  if (cost < 5000) return "a month of cloud hosting"
  return "a junior developer's monthly salary"
}
