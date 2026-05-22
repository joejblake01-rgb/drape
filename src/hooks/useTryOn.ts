'use client'

import { useCallback, useRef, useState } from 'react'
import { uploadPersonPhoto } from '@/lib/supabase-upload'

export type TryOnStatus = 'idle' | 'uploading' | 'predicting' | 'polling' | 'done' | 'error'

interface TryOnResult {
  status: TryOnStatus
  outputUrl: string | null
  error: string | null
  run: (personFile: File, garmentImageUrl: string, category: string) => Promise<void>
  reset: () => void
}

const POLL_INTERVAL_MS = 3000
const MAX_POLLS = 40

export function useTryOn(): TryOnResult {
  const [status, setStatus] = useState<TryOnStatus>('idle')
  const [outputUrl, setOutputUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const abortRef = useRef(false)

  const run = useCallback(async (personFile: File, garmentImageUrl: string, category: string) => {
    abortRef.current = false
    setStatus('uploading')
    setOutputUrl(null)
    setError(null)

    let personImageUrl: string
    try {
      personImageUrl = await uploadPersonPhoto(personFile)
    } catch (e) {
      setStatus('error')
      setError(e instanceof Error ? e.message : 'Upload failed')
      return
    }

    if (abortRef.current) return
    setStatus('predicting')

    let predictionId: string
    try {
      const res = await fetch('/api/tryon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ personImageUrl, garmentImageUrl, category }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Prediction request failed')
      predictionId = data.id
    } catch (e) {
      setStatus('error')
      setError(e instanceof Error ? e.message : 'Prediction failed')
      return
    }

    if (abortRef.current) return
    setStatus('polling')

    for (let i = 0; i < MAX_POLLS; i++) {
      await new Promise((r) => setTimeout(r, POLL_INTERVAL_MS))
      if (abortRef.current) return

      try {
        const res = await fetch(`/api/tryon/status/${predictionId}`)
        const data = await res.json()

        if (data.status === 'succeeded') {
          const url = Array.isArray(data.output) ? data.output[0] : data.output
          setOutputUrl(url ?? null)
          setStatus('done')
          return
        }

        if (data.status === 'failed' || data.status === 'canceled') {
          throw new Error(data.error ?? `Prediction ${data.status}`)
        }
      } catch (e) {
        setStatus('error')
        setError(e instanceof Error ? e.message : 'Polling failed')
        return
      }
    }

    setStatus('error')
    setError('Timed out waiting for result')
  }, [])

  const reset = useCallback(() => {
    abortRef.current = true
    setStatus('idle')
    setOutputUrl(null)
    setError(null)
  }, [])

  return { status, outputUrl, error, run, reset }
}
