import type { TIncidentSeverity, TIncidentStatus } from '../type/incdent'

export const statusColorMap: Record<TIncidentStatus, string> = {
  Open: 'primary',
  Acknowledged: 'info',
  InProgress: 'warning',
  Resolved: 'success',
}

export const severityColorMap: Record<TIncidentSeverity, string> = {
  Low: 'success',
  Medium: 'warning',
  High: 'error',
  Critical: 'primary',
}
