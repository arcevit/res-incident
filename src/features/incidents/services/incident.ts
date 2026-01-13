import { incidentConfig } from '@/core/config/config'
import type { TIncident, TIncidentAssignee, TIncidentStatus } from '../type/incdent'
import { queryClient, useFetch, usePatch } from '@/core/apiUtils/queryHelper'

const { get_incident } = incidentConfig

export const useGetIncident = ({ id, enabled = true }: { id: string; enabled?: boolean }) => {
  const { url, queryKey } = get_incident
  return useFetch<TIncident>(queryKey(id), url(id), undefined, { enabled: enabled && !!id })
}

export const useUpdateIncident = (id: string) => {
  const { url } = incidentConfig.get_incident
  return usePatch<TIncident, { assignee: TIncidentAssignee | null; status: TIncidentStatus }>(
    url(id),
    undefined,
    {
      onSuccess: () => {
        // Invalidate and refetch incident data after a successful update
        queryClient.invalidateQueries({ queryKey: get_incident.queryKey(id) })
      },
    },
  )
}
