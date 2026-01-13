import type { TIncidentStatus } from '../type/incdent'

export const assignees = [
  { id: 'usr-1', displayName: 'Alice Jensen' },
  { id: 'usr-2', displayName: 'Brian Thomsen' },
  { id: 'usr-3', displayName: 'Clara Madsen' },
  { id: 'usr-4', displayName: 'David Holm' },
]

export const statuses: TIncidentStatus[] = ['Open', 'Acknowledged', 'InProgress', 'Resolved']

export const incidentSeverities = ['Critical', 'High', 'Medium', 'Low']
