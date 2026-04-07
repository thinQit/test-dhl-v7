'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Search, AlertTriangle, CheckCircle2 } from 'lucide-react'

interface TrackingTimelineItem {
  label: string
  location: string
  timestamp: string
}
interface TrackingException {
  code: string
  message: string
}
interface TrackingResult {
  status: string
  estimatedDelivery: string
  timeline: TrackingTimelineItem[]
  exceptions: TrackingException[]
}

export default function TrackingForm() {
  const [trackingNumber, setTrackingNumber] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<TrackingResult | null>(null)
  const [error, setError] = useState('')

  const handleTrack = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ trackingNumber }),
      })
      if (!res.ok) throw new Error('Unable to fetch tracking details.')
      const json = await res.json()
      if (!json.ok) throw new Error(json.message || 'Tracking error.')
      setResult(json.data)
    } catch (e) {
      setResult(null)
      setError((e as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="tracking" className="bg-background py-20 md:py-24">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <h2 className="mb-6 text-3xl font-semibold text-foreground md:text-4xl">Track Your Shipment</h2>
        <div className="flex flex-col gap-3 md:flex-row">
          <Input
            value={trackingNumber}
            onChange={(e) => setTrackingNumber(e.target.value)}
            placeholder="Enter DHL tracking number"
            className="h-12"
          />
          <Button
            onClick={handleTrack}
            disabled={loading || !trackingNumber}
            className="h-12 md:w-44 min-h-10 bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <Search className="mr-2 h-4 w-4" />
            {loading ? 'Tracking...' : 'Track'}
          </Button>
        </div>

        {result && (
          <Card className="mt-8 rounded-xl border border-border bg-muted p-6">
            <div className="mb-4 flex items-center gap-2">
              {result.exceptions && result.exceptions.length > 0 ? (
                <AlertTriangle className="h-5 w-5 text-destructive" />
              ) : (
                <CheckCircle2 className="h-5 w-5 text-green-600" />
              )}
              <p className="font-semibold text-foreground">Status: {result.status}</p>
            </div>
            <div className="mb-3 text-sm text-muted-foreground">
              Estimated delivery: {result.estimatedDelivery}
            </div>
            <div className="space-y-4">
              {result.timeline.map((event, idx) => (
                <div key={event.label + event.timestamp + idx} className="relative border-l-2 border-primary pl-4">
                  <p className="text-sm font-semibold text-foreground">{event.label}</p>
                  <p className="text-xs text-muted-foreground">{event.location}</p>
                  <p className="text-xs text-muted-foreground">{event.timestamp}</p>
                </div>
              ))}
            </div>
            {result.exceptions && result.exceptions.length > 0 && (
              <div className="mt-4">
                <div className="text-sm font-semibold text-destructive">Exceptions</div>
                <ul className="ml-2 mt-1 list-disc text-xs text-destructive">
                  {result.exceptions.map((ex, i) => (
                    <li key={ex.code + i}>{ex.message}</li>
                  ))}
                </ul>
              </div>
            )}
            {error && <p className="mt-4 text-xs text-destructive">{error}</p>}
          </Card>
        )}
        {error && !result && (
          <div className="mt-6 text-destructive text-sm">{error}</div>
        )}
      </div>
    </section>
  )
}
