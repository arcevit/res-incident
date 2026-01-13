import type { TIncidentSeverity } from '../type/incdent'

export const severityIconMap: Record<TIncidentSeverity, string> = {
  Low: 'mdi-checkbox-marked-circle',
  Medium: 'mdi-alert',
  High: 'mdi-alert-circle',
  Critical: 'mdi-alert',
}
