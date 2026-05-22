'use client'

import { useState } from 'react'
import Link from 'next/link'
import { SWATCHES } from '@/lib/swatches'

const TODAY_DROPS = [
  {
    color:    SWATCHES.navy,
    name:     'Linen Relaxed Blazer',
    store:    'Zara',
    was:      '€69.95',
    now:      '€54.95',
    saving:   '−€15',
    pct:      '21% off',
  },
  {
    color:    SWATCHES.camel,
    name:     'Oversized Cord Shirt',
    store:    'ASOS',
    was:      '£38.00',
    now:      '£28.00',
    saving:   '−£10',
    pct:      '26% off',
  },
  {
    color:    SWATCHES.sand,
    name:     'Structured Sand Trench',
    store:    'Zara',
    was:      '€129.00',
    now:      '€99.00',
    saving:   '−€30',
    pct:      '23% off',
  },
]

const WATCHING = [
  { color: SWATCHES.rust,     name: 'Handmade Rust Overshirt', store: 'Etsy',   target: '€40.00', current: '€54.00' },
  { color: SWATCHES.moss,     name: 'Moss Relaxed Hoodie',     store: 'Boohoo', target: '£18.00', current: '£22.00' },
  { color: SWATCHES.charcoal, name: 'Slim Tapered Chino',      store: 'ASOS',   target: '£25.00', current: '£32.00' },
  { color: SWATCHES.olive,    name: 'Wide-Leg Cargo Trouser',  store: 'Bershka',target: '€28.00', current: '€35.99' },
]

export default function AlertsPage() {
  const [dismissed, setDismissed] = useState<Set<string>>(new Set())

  return (
    <div>
      {/* Header */}
      <div className="px-8 py-6 border-b border-stone flex items-center justify-between">
        <h2 className="font-serif text-[26px] font-light">Price Alerts</h2>
        <span className="text-[12.5px] text-mocha">3 drops today</span>
      </div>

      <div className="px-8 py-6 space-y-4">

        {/* Today's drops */}
        <div className="bg-warm-white border border-stone rounded-xl px-5 py-4">
          <p className="text-[11px] tracking-[0.1em] uppercase text-taupe mb-3 font-medium">Today&apos;s Drops</p>
          {TODAY_DROPS.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between gap-3 py-3 border-b border-stone last:border-0"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="w-11 h-11 rounded-lg shrink-0" style={{ background: item.color }} />
                <div className="min-w-0">
                  <div className="text-[13px] text-deep font-normal truncate">{item.name}</div>
                  <div className="text-[11px] text-taupe">{item.store} · Was <span className="line-through">{item.was}</span></div>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-[16px] font-medium" style={{ color: '#3A6B3A' }}>{item.now}</div>
                <div className="text-[11px] text-sage">{item.saving} ({item.pct})</div>
              </div>
              <Link
                href="/tryon"
                className="shrink-0 bg-deep text-warm-white px-4 py-2 rounded-lg text-xs font-medium hover:bg-bark transition-colors"
              >
                Shop Now
              </Link>
            </div>
          ))}
        </div>

        {/* Watching */}
        <div className="bg-warm-white border border-stone rounded-xl px-5 py-4">
          <p className="text-[11px] tracking-[0.1em] uppercase text-taupe mb-3 font-medium">
            Watching ({WATCHING.length})
          </p>
          {WATCHING.filter((item) => !dismissed.has(item.name)).map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between gap-3 py-3 border-b border-stone last:border-0"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="w-11 h-11 rounded-lg shrink-0" style={{ background: item.color }} />
                <div className="min-w-0">
                  <div className="text-[13px] text-deep font-normal truncate">{item.name}</div>
                  <div className="text-[11px] text-taupe">{item.store}</div>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-[13px] text-bark font-medium">{item.current}</div>
                <div className="text-[11px] text-taupe">Target: {item.target}</div>
              </div>
              <button
                onClick={() => setDismissed((prev) => new Set([...prev, item.name]))}
                className="shrink-0 text-taupe hover:text-bark transition-colors text-lg leading-none"
                title="Remove alert"
              >
                ×
              </button>
            </div>
          ))}
          {WATCHING.filter((item) => !dismissed.has(item.name)).length === 0 && (
            <p className="text-[13px] text-taupe py-4 text-center">No items being watched.</p>
          )}
        </div>

        {/* Add alert CTA */}
        <Link
          href="/discover"
          className="flex items-center justify-center gap-2 w-full border-[1.5px] border-dashed border-taupe rounded-xl py-4 text-[13px] text-taupe hover:border-mocha hover:text-mocha transition-colors cursor-pointer"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          Browse items to set price alerts
        </Link>
      </div>
    </div>
  )
}
