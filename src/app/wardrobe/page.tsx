'use client'

import { useState } from 'react'
import Link from 'next/link'
import { SWATCHES } from '@/lib/swatches'

const TABS = ['All Items', 'Tops', 'Bottoms', 'Outerwear', 'Saved Outfits']

const ITEMS = [
  { color: SWATCHES.navy,     store: 'Zara',   tagCls: 'bg-deep/10 text-bark',    label: 'Linen Blazer'     },
  { color: SWATCHES.olive,    store: 'ASOS',   tagCls: 'bg-bark/10 text-mocha',   label: 'Cargo Trouser'    },
  { color: SWATCHES.cream,    store: 'Vinted', tagCls: 'bg-green-900/10 text-green-700', label: 'Cream Knit' },
  { color: SWATCHES.camel,    store: 'ASOS',   tagCls: 'bg-bark/10 text-mocha',   label: 'Cord Shirt'       },
  { color: SWATCHES.rust,     store: 'Etsy',   tagCls: 'bg-clay/15 text-[#8B4513]', label: 'Rust Overshirt' },
  { color: SWATCHES.charcoal, store: 'Zara',   tagCls: 'bg-deep/10 text-bark',    label: 'Slim Chino'       },
  { color: SWATCHES.sand,     store: 'Zara',   tagCls: 'bg-deep/10 text-bark',    label: 'Sand Trench'      },
  { color: SWATCHES.moss,     store: 'ASOS',   tagCls: 'bg-bark/10 text-mocha',   label: 'Moss Hoodie'      },
  { color: SWATCHES.sage,     store: 'Vinted', tagCls: 'bg-green-900/10 text-green-700', label: 'Sage Jacket'},
  { color: SWATCHES.slate,    store: 'ASOS',   tagCls: 'bg-bark/10 text-mocha',   label: 'Slate Tee'        },
  { color: SWATCHES.ecru,     store: 'Vinted', tagCls: 'bg-green-900/10 text-green-700', label: 'Ecru Linen Shirt' },
]

const OUTFIT_SLOTS = [
  { color: SWATCHES.navy,     filled: true  },
  { color: SWATCHES.charcoal, filled: true  },
  { color: '#2C2218',         filled: true  },
  { color: '',                filled: false, label: 'Accessory' },
]

const SAVED_OUTFITS = [
  { halves: [SWATCHES.navy, SWATCHES.charcoal], label: 'Smart Casual #1' },
  { halves: [SWATCHES.camel, SWATCHES.olive],   label: 'Weekend Fit'     },
  { halves: [SWATCHES.cream, SWATCHES.ecru],    label: 'Summer Neutrals' },
]

export default function WardrobePage() {
  const [activeTab, setActiveTab] = useState('All Items')

  return (
    <div>
      {/* Header */}
      <div className="px-8 py-6 border-b border-stone flex items-center justify-between">
        <h2 className="font-serif text-[26px] font-light">My Wardrobe</h2>
        <div className="flex gap-6">
          {[{ n: '12', l: 'Saved' }, { n: '4', l: 'Stores' }, { n: '3', l: 'Outfits' }].map((s) => (
            <div key={s.l} className="text-center">
              <span className="font-serif text-[22px] font-light text-deep block">{s.n}</span>
              <span className="text-[10px] text-taupe uppercase tracking-[0.08em]">{s.l}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex px-8 border-b border-stone">
        {TABS.map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-4 py-[9px] text-[13px] cursor-pointer border-b-2 -mb-px transition-all duration-150 ${activeTab === tab ? 'text-deep border-deep' : 'text-taupe border-transparent hover:text-bark'}`}>
            {tab}
          </button>
        ))}
      </div>

      <div className="px-8 py-5">
        {/* Item grid */}
        <div className="grid grid-cols-5 gap-3 mb-7">
          {ITEMS.map((item) => (
            <Link key={item.label} href="/tryon"
              className="rounded-[10px] overflow-hidden cursor-pointer border border-stone bg-warm-white hover:border-taupe hover:-translate-y-px transition-all duration-200 relative">
              <div className="w-full aspect-square" style={{ background: item.color }} />
              <span className={`absolute top-[7px] left-[7px] text-[9px] px-2 py-0.5 rounded-[10px] font-medium ${item.tagCls}`}>
                {item.store}
              </span>
              <div className="px-2 py-[6px] text-[11.5px] text-bark">{item.label}</div>
            </Link>
          ))}
          <Link href="/discover"
            className="rounded-[10px] overflow-hidden cursor-pointer border-[1.5px] border-dashed border-taupe flex items-center justify-center flex-col gap-1.5 min-h-[120px] bg-transparent hover:border-mocha transition-colors">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C4BDB0" strokeWidth="1.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            <span className="text-[11px] text-taupe">Add item</span>
          </Link>
        </div>

        {/* Outfit Builder */}
        <div className="font-serif text-[18px] font-light text-deep mb-3.5">Outfit Builder</div>
        <div className="bg-cream rounded-xl p-5 mb-5">
          <div className="flex gap-3 mb-4">
            {OUTFIT_SLOTS.map((slot, i) => (
              <div key={i}
                className={`flex-1 aspect-[3/4] rounded-[10px] flex flex-col items-center justify-center cursor-pointer transition-all duration-200 overflow-hidden relative ${slot.filled ? 'border border-stone' : 'border-[1.5px] border-dashed border-taupe hover:border-mocha bg-warm-white'}`}>
                {slot.filled
                  ? <div className="absolute inset-0" style={{ background: slot.color }} />
                  : <><span className="text-[22px] text-taupe mb-1">+</span><span className="text-[10px] text-taupe">{slot.label}</span></>
                }
              </div>
            ))}
          </div>
          <p className="text-xs text-mocha mb-3.5">Navy Blazer · Slim Chino · Black Derby — tap any slot to swap</p>
          <div className="flex gap-2">
            <button className="bg-deep text-warm-white border-none px-5 py-2.5 rounded-lg font-sans text-[13px] font-medium cursor-pointer hover:bg-bark transition-colors">
              Save Outfit
            </button>
            <button className="bg-transparent text-deep border border-taupe px-5 py-2.5 rounded-lg font-sans text-[13px] cursor-pointer hover:border-bark transition-colors">
              📸 Share Look
            </button>
          </div>
        </div>

        {/* Saved Outfits */}
        <div className="font-serif text-[18px] font-light text-deep mb-3.5 mt-1">Saved Outfits</div>
        <div className="flex gap-3 overflow-x-auto pb-1">
          {SAVED_OUTFITS.map((outfit) => (
            <div key={outfit.label}
              className="shrink-0 w-[120px] border border-stone rounded-[10px] overflow-hidden cursor-pointer bg-warm-white hover:border-taupe transition-colors">
              <div className="w-full h-20 flex">
                <div className="flex-1 h-full" style={{ background: outfit.halves[0] }} />
                <div className="flex-1 h-full" style={{ background: outfit.halves[1] }} />
              </div>
              <div className="px-2 py-[6px] text-[11px] text-bark">{outfit.label}</div>
            </div>
          ))}
          <div className="shrink-0 w-[120px] border border-dashed border-taupe rounded-[10px] flex items-center justify-center min-h-[100px] cursor-pointer hover:border-mocha transition-colors">
            <span className="text-[11px] text-taupe text-center">+ New outfit</span>
          </div>
        </div>
      </div>
    </div>
  )
}
