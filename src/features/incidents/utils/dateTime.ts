export function formatDate(dateString: string): string {
  const date = new Date(dateString)

  // datetime: Jan 10, 2026, 8:30 AM
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: false,
  })
}
