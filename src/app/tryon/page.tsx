'use client'

import { useState } from 'react'
import { SWATCHES } from '@/lib/swatches'

const SIZES = ['XS', 'S', 'M', 'L', 'XL']
const COLORS = [
  { bg: '#2C3E6B', label: 'Navy'  },
  { bg: '#5C4D3C', label: 'Bark'  },
  { bg: '#C4BDB0', label: 'Stone' },
  { bg: '#2C2218', label: 'Black' },
]
const COMPLETE = [
  { color: SWATCHES.charcoal, label: 'Chino · £32'  },
  { color: '#F8F6F2',          label: 'Shirt · €29'  },
  { color: '#2C2218',          label: 'Shoe · €89'   },
]
const SIMILAR = [
  { color: SWATCHES.camel,    price: '£44' },
  { color: SWATCHES.charcoal, price: '€58' },
  { color: SWATCHES.ecru,     price: '€39' },
]

export default function TryOnPage() {
  const [selectedSize, setSelectedSize] = useState('M')
  const [selectedColor, setSelectedColor] = useState(COLORS[0].bg)

  return (
    <div className="flex h-full">
      {/* Left viewport */}
      <div className="flex-1 bg-cream flex flex-col items-center justify-center p-6 relative">
        <div className="w-[290px] h-[470px] bg-warm-white rounded-[18px] border border-stone relative overflow-hidden flex items-center justify-center">
          <svg width="210" height="420" viewBox="0 0 180 360" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="90" cy="40" rx="24" ry="28" fill="#E8B88A" stroke="#C4906B" strokeWidth="0.5"/>
            <ellipse cx="90" cy="22" rx="24" ry="14" fill="#3D2B1A"/>
            <rect x="82" y="64" width="16" height="14" fill="#E8B88A"/>
            <path d="M48 78 Q58 70 82 74 L82 158 L48 158 Z" fill={selectedColor} stroke="#1A2D5A" strokeWidth="0.5"/>
            <path d="M132 78 Q122 70 98 74 L98 158 L132 158 Z" fill={selectedColor} stroke="#1A2D5A" strokeWidth="0.5"/>
            <rect x="82" y="74" width="16" height="84" fill={selectedColor}/>
            <path d="M84 74 L90 92 L96 74" fill="#FAFAF7" stroke="#E0E0D8" strokeWidth="0.5"/>
            <path d="M56 98 L68 98 L66 106 L54 106Z" fill={selectedColor} stroke="#A8B5A0" strokeWidth="0.5"/>
            <path d="M58 98 L62 94 L64 98" fill="#A8B5A0"/>
            <path d="M48 78 Q34 112 38 148" fill="none" stroke={selectedColor} strokeWidth="16" strokeLinecap="round"/>
            <path d="M132 78 Q146 112 142 148" fill="none" stroke={selectedColor} strokeWidth="16" strokeLinecap="round"/>
            <path d="M38 148 Q36 158 40 162" fill="none" stroke="#E8B88A" strokeWidth="12" strokeLinecap="round"/>
            <path d="M142 148 Q144 158 140 162" fill="none" stroke="#E8B88A" strokeWidth="12" strokeLinecap="round"/>
            <path d="M56 158 L82 158 L80 260 L58 260 Z" fill="#5A6A7A"/>
            <path d="M98 158 L124 158 L122 260 L100 260 Z" fill="#5A6A7A"/>
            <rect x="60" y="260" width="20" height="52" rx="6" fill="#E8B88A"/>
            <rect x="100" y="260" width="20" height="52" rx="6" fill="#E8B88A"/>
            <ellipse cx="70" cy="316" rx="18" ry="8" fill="#2C2218"/>
            <ellipse cx="110" cy="316" rx="18" ry="8" fill="#2C2218"/>
            <circle cx="82" cy="42" r="2.5" fill="#5C3A1A"/>
            <circle cx="98" cy="42" r="2.5" fill="#5C3A1A"/>
            <path d="M85 52 Q90 56 95 52" fill="none" stroke="#5C3A1A" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-deep/85 text-warm-white text-[11px] px-4 py-[7px] rounded-full whitespace-nowrap tracking-[0.04em]">
            Linen Relaxed Blazer — Zara
          </div>
        </div>

        {/* Side controls with tooltips */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2">
          {[
            { tip: 'Rotate',      icon: <><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></> },
            { tip: 'Zoom in',     icon: <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></> },
            { tip: 'Zoom out',    icon: <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></> },
            { tip: 'Front/Back',  icon: <><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></> },
          ].map(({ tip, icon }) => (
            <div key={tip} className="relative group">
              <button className="w-[38px] h-[38px] bg-warm-white border border-stone rounded-[9px] flex items-center justify-center cursor-pointer hover:bg-stone transition-colors">
                <svg viewBox="0 0 24 24" fill="none" stroke="#5C4D3C" strokeWidth="1.5" className="w-4 h-4">{icon}</svg>
              </button>
              <span className="absolute right-[48px] top-1/2 -translate-y-1/2 bg-deep text-warm-white text-[10px] px-2 py-1 rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {tip}
              </span>
            </div>
          ))}
        </div>

        {/* Action pills */}
        <div className="mt-3.5 flex gap-2">
          {['📸 Share Look', '🔔 Price Alert'].map((label) => (
            <button key={label} className="text-[11.5px] text-taupe px-3.5 py-1.5 bg-warm-white border border-stone rounded-full cursor-pointer hover:border-taupe transition-colors">
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="w-[310px] border-l border-stone flex flex-col overflow-y-auto custom-scroll">
        <div className="px-[22px] pt-5 pb-4 border-b border-stone">
          <div className="text-[10px] text-mocha tracking-[0.08em] uppercase mb-1">Zara · Menswear</div>
          <div className="font-serif text-[23px] font-light text-deep mb-1.5">Linen Relaxed Blazer</div>
          <div className="text-[19px] text-bark font-light">€69.95</div>
        </div>

        {/* Size */}
        <div className="px-[22px] py-3.5 border-b border-stone">
          <div className="text-[10px] tracking-[0.1em] uppercase text-taupe mb-2.5 font-medium">Select Size</div>
          <div className="flex gap-1.5 flex-wrap">
            {SIZES.map((s) => (
              <button key={s} onClick={() => setSelectedSize(s)}
                className={`w-[42px] h-[42px] rounded-lg border text-[12.5px] cursor-pointer transition-all duration-150 font-sans ${selectedSize === s ? 'bg-deep text-warm-white border-deep' : 'bg-warm-white text-bark border-stone hover:border-taupe'}`}>
                {s}
              </button>
            ))}
          </div>
          <div className="bg-cream rounded-lg px-3 py-2.5 flex items-center gap-2.5 mt-2.5">
            <div className="w-2 h-2 rounded-full bg-sage shrink-0" />
            <span className="text-xs text-bark leading-[1.5]">M is your best fit based on your measurements</span>
          </div>
        </div>

        {/* Colour */}
        <div className="px-[22px] py-3.5 border-b border-stone">
          <div className="text-[10px] tracking-[0.1em] uppercase text-taupe mb-2.5 font-medium">Colour</div>
          <div className="flex gap-2.5 items-center mt-2">
            {COLORS.map((c) => (
              <div key={c.label} className="relative group">
                <button title={c.label} onClick={() => setSelectedColor(c.bg)}
                  className="w-[26px] h-[26px] rounded-full cursor-pointer transition-all duration-150"
                  style={{ background: c.bg, border: selectedColor === c.bg ? '2px solid #2C2218' : '2px solid transparent', transform: selectedColor === c.bg ? 'scale(1.15)' : 'scale(1)' }}
                />
                <span className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-deep text-warm-white text-[9px] px-1.5 py-[3px] rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  {c.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Complete the Look */}
        <div className="px-[22px] py-3.5 border-b border-stone">
          <div className="text-[10px] tracking-[0.1em] uppercase text-taupe mb-2.5 font-medium">Complete the Look</div>
          <div className="flex gap-2.5 overflow-x-auto pb-1">
            {COMPLETE.map((item) => (
              <div key={item.label} className="shrink-0 w-[72px] border border-stone rounded-[9px] overflow-hidden cursor-pointer hover:border-taupe transition-colors">
                <div className="w-full aspect-[3/4]" style={{ background: item.color }} />
                <div className="text-[9.5px] px-[5px] py-[3px] text-bark text-center">{item.label}</div>
              </div>
            ))}
            <div className="shrink-0 w-[72px] h-[88px] border-[1.5px] border-dashed border-taupe rounded-[9px] flex items-center justify-center cursor-pointer hover:border-mocha hover:text-mocha transition-colors text-xl text-taupe">
              +
            </div>
          </div>
        </div>

        {/* Similar */}
        <div className="px-[22px] py-3.5 border-b border-stone">
          <div className="text-[10px] tracking-[0.1em] uppercase text-taupe mb-0.5 font-medium">Similar Items</div>
        </div>
        <div className="grid grid-cols-3 gap-2 px-[22px] py-3.5">
          {SIMILAR.map((item) => (
            <div key={item.price} className="rounded-lg overflow-hidden cursor-pointer border border-stone hover:border-taupe transition-colors">
              <div className="w-full aspect-[3/4]" style={{ background: item.color }} />
              <div className="text-[11px] px-1.5 py-1 text-bark font-medium">{item.price}</div>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <button className="mx-[22px] mt-1 mb-2 bg-deep text-warm-white border-none rounded-[10px] py-3 text-[13.5px] font-medium cursor-pointer hover:bg-bark transition-colors font-sans">
          Add to Wardrobe
        </button>
        <div className="flex gap-2 mx-[22px] mb-4">
          {['♡ Wishlist', '📸 Share Look', '🔔 Alert me'].map((label) => (
            <button key={label} className="flex-1 bg-transparent text-deep border border-stone rounded-[10px] py-2.5 font-sans text-[12px] cursor-pointer hover:border-taupe transition-colors text-center">
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
