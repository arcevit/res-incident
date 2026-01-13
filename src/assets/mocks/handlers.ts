import { http, HttpResponse, delay } from 'msw'
import { mockIncidents } from './mockData'

export default [
  http.get('/api/incidents', async ({ request }) => {
    const url = new URL(request.url)
    const searchParamsSeverity = url.searchParams.getAll('severity')
    if (searchParamsSeverity.length) {
      const severities = searchParamsSeverity.flatMap((param) => param.split(','))
      const filteredIncidents = []
      for (const severity of severities) {
        const incidentsBySeverity = mockIncidents.filter(
          (incident) => incident.severity === severity,
        )
        filteredIncidents.push(...incidentsBySeverity)
      }
      await delay(1000)
      return HttpResponse.json(filteredIncidents)
    }
    await delay(1000)
    return HttpResponse.json(mockIncidents)
  }),

  http.get<{ id: string }>('/api/incidents/:id', async ({ params }) => {
    const { id } = params
    await delay(1000)
    return HttpResponse.json(mockIncidents.find((incident) => incident.id === id))
  }),

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  http.patch<{ id: string; payload: any }>('/api/incidents/:id', async ({ params, request }) => {
    const { id } = params
    const updatedData = await request.json()
    const incidentIndex = mockIncidents.findIndex((incident) => incident.id === id)
    if (incidentIndex === -1) {
      return HttpResponse.json({ message: 'Incident not found' }, { status: 404 })
    }
    //@ts-expect-error: any
    const updatedIncident = { ...mockIncidents[incidentIndex], ...updatedData }
    mockIncidents[incidentIndex] = updatedIncident
    await delay(1000)
    return HttpResponse.json(updatedIncident)
  }),
]
