import { useEffect, useState } from 'react'

export type PdfAvailability = 'checking' | 'available' | 'unavailable' | 'error'

export function usePublicPdfAvailability(path?: string): PdfAvailability {
  const [result, setResult] = useState<{ path?: string; availability: PdfAvailability }>(() => ({
    path,
    availability: path ? 'checking' : 'unavailable',
  }))
  const availability = result.path === path
    ? result.availability
    : path
      ? 'checking'
      : 'unavailable'

  useEffect(() => {
    if (!path) return

    let active = true
    const controller = new AbortController()

    const checkAvailability = async () => {
      try {
        const response = await fetch(path, {
          method: 'HEAD',
          cache: 'no-store',
          signal: controller.signal,
        })
        const contentType = response.headers.get('content-type')?.toLowerCase() ?? ''

        if (active) {
          setResult({
            path,
            availability: response.ok && contentType.includes('application/pdf') ? 'available' : 'unavailable',
          })
        }
      } catch (error) {
        if (controller.signal.aborted) return
        console.error(`Unable to verify PDF at ${path}`, error)
        if (active) setResult({ path, availability: 'error' })
      }
    }

    void checkAvailability()
    return () => {
      active = false
      controller.abort()
    }
  }, [path])

  return availability
}
