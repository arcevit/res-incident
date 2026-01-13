import type { TIncidentSeverity } from '@/features/incidents/type/incdent'

export const BaseUrl = import.meta.env.VITE_BASE_URL

export const incidentConfig = {
  get_incidents: {
    url: (filterBy: TIncidentSeverity[]) =>
      `/incidents${filterBy.length ? `?severity=${filterBy.join(',')}` : ''}`,
    queryKey: (severities: TIncidentSeverity[]) => ['incidents', ...severities] as const,
  },
  get_incident: {
    url: (id: string) => `/incidents/${id}`,
    queryKey: (id: string) => ['incident', id] as const,
  },
}
