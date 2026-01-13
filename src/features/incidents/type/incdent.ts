export type TIncident = {
  id: string
  title: string
  description: string
  severity: TIncidentSeverity
  status: TIncidentStatus
  service: TIncidentService
  createdAt: string
  updatedAt: string
  assignee: TIncidentAssignee
}

export type TIncidentSeverity = 'Low' | 'Medium' | 'High' | 'Critical'

export type TIncidentStatus = 'Open' | 'Acknowledged' | 'InProgress' | 'Resolved'

export type TIncidentAssignee = {
  id: string
  displayName: string
} | null

export type TIncidentService = {
  id: string
  name: string
}
