import { incidentConfig } from '@/core/config/config'
import type { TIncident, TIncidentSeverity } from '../type/incdent'
import { useFetch } from '@/core/apiUtils/queryHelper'

const { get_incidents } = incidentConfig

export const useGetIncidents = ({
  enabled = true,
  filterBy = [],
}: {
  enabled?: boolean
  filterBy?: TIncidentSeverity[]
}) => {
  const { url, queryKey } = get_incidents
  return useFetch<TIncident[]>(queryKey(filterBy), url(filterBy), undefined, { enabled })
}
