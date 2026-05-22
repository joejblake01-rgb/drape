'use client'

import { useState } from 'react'
import Link from 'next/link'
import { SWATCHES } from '@/lib/swatches'

const CATEGORIES = ['All', 'Tops', 'Trousers', 'Outerwear', 'Knitwear', 'Footwear', 'Accessories', 'Price Drops']
const SOURCES = ['All Stores', 'Vinted', 'ASOS', 'Zara', 'Bershka', 'Etsy', 'Boohoo']

const PRODUCTS = [
  { brand: 'Zara',    name: 'Linen Relaxed Blazer',   price: '€69.95', fit: 'Good fit',  color: SWATCHES.navy,    badge: { label: '🔥 Best seller', cls: 'bg-clay/90 text-[#5C2A10]' } },
  { brand: 'ASOS',    name: 'Oversized Cord Shirt',    price: '£38.00', fit: 'True size', color: SWATCHES.camel,   badge: { label: '✨ New in',       cls: 'bg-sage/90 text-[#2C4A24]' } },
  { brand: 'Vinted',  name: 'Vintage Cream Knit',      price: '€22.00', fit: 'Size up',   color: SWATCHES.cream,   badge: null },
  { brand: 'Bershka', name: 'Wide-Leg Cargo Trouser',  price: '€35.99', fit: 'Good fit',  color: SWATCHES.olive,   badge: null },
  { brand: 'ASOS',    name: 'Slim Tapered Chino',      price: '£32.00', fit: 'True size', color: SWATCHES.charcoal,badge: null },
  { brand: 'Etsy',    name: 'Handmade Rust Overshirt', price: '€54.00', fit: 'Size down', color: SWATCHES.rust,    badge: null },
  { brand: 'Zara',    name: 'Structured Sand Trench',  price: '€129.00',fit: 'Good fit',  color: SWATCHES.sand,    badge: null },
  { brand: 'Boohoo',  name: 'Moss Relaxed Hoodie',     price: '£22.00', fit: 'True size', color: SWATCHES.moss,    badge: null },
]

export default function DiscoverPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeSource, setActiveSource] = useState('All Stores')
  const [query, setQuery] = useState('')

  return (
    <div className="h-full flex flex-col">
      {/* Sticky header */}
      <div className="px-8 pt-[22px] pb-3.5 border-b border-stone sticky top-0 bg-warm-white z-10">
        <div className="flex items-center gap-3 mb-3.5">
          <h2 className="font-serif text-[26px] font-light shrink-0">Discover</h2>
          <div className="relative flex-1 max-w-[300px]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              className="absolute left-[10px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-taupe">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input type="text" placeholder="Search clothes, brands..." value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-stone border-none pl-[34px] pr-3 py-2 rounded-lg text-[13px] text-deep outline-none font-sans placeholder:text-taupe"
            />
          </div>
        </div>
        <div className="flex gap-2 flex-nowrap overflow-x-auto pb-0.5">
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-[15px] py-1.5 rounded-full text-xs cursor-pointer whitespace-nowrap transition-all duration-150 border ${activeCategory === cat ? 'bg-deep text-warm-white border-deep' : 'bg-warm-white text-bark border-stone hover:bg-deep hover:text-warm-white hover:border-deep'}`}>
              {cat}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5 mt-2 flex-nowrap overflow-x-auto">
          {SOURCES.map((src) => (
            <button key={src} onClick={() => setActiveSource(src)}
              className={`px-[13px] py-1 rounded-full text-[11px] cursor-pointer whitespace-nowrap transition-all duration-150 border ${activeSource === src ? 'bg-mocha text-warm-white border-mocha' : 'bg-warm-white text-mocha border-stone hover:bg-mocha hover:text-warm-white hover:border-mocha'}`}>
              {src}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-4 gap-3.5 p-8">
        {PRODUCTS.map((p) => (
          <div key={p.name}
            className="bg-warm-white border border-stone rounded-xl overflow-hidden cursor-pointer hover:border-taupe hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(44,34,24,0.09)] transition-all duration-200 group"
          >
            <Link href="/tryon">
              <div className="relative w-full aspect-[3/4]" style={{ background: p.color }}>
                <span className="absolute top-2.5 left-2.5 bg-warm-white/[0.92] text-bark text-[9px] px-2 py-[3px] rounded-full font-medium">{p.brand}</span>
                <span className="absolute bottom-2.5 right-2.5 bg-deep text-warm-white text-[10px] px-[11px] py-[5px] rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200">Try On</span>
                <div className="absolute top-2.5 right-2.5 w-[30px] h-[30px] rounded-full bg-warm-white/90 flex items-center justify-center hover:bg-warm-white transition-colors">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#5C4D3C" strokeWidth="1.5" className="w-3.5 h-3.5">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                  </svg>
                </div>
                {/* Alert me — appears on hover */}
                <div className="absolute bottom-2.5 left-2.5 bg-warm-white/[0.92] text-bark text-[9px] px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-1 cursor-pointer">
                  🔔 Alert me
                </div>
                {p.badge && (
                  <span className={`absolute left-2.5 text-[9px] px-2 py-[3px] rounded-[10px] font-medium ${p.badge.cls}`}
                    style={{ bottom: '38px' }}>
                    {p.badge.label}
                  </span>
                )}
              </div>
            </Link>
            <div className="px-3 pt-2.5 pb-3">
              <div className="text-[10px] text-mocha tracking-[0.06em] uppercase mb-0.5">{p.brand}</div>
              <div className="text-[13px] text-deep mb-1.5 leading-[1.3]">{p.name}</div>
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-bark font-medium">{p.price}</span>
                <span className="text-[10px] text-sage bg-sage/15 px-1.5 py-px rounded-full">{p.fit}</span>
              </div>
              <Link href="/tryon" className="text-[10.5px] text-mocha mt-1.5 block hover:text-bark transition-colors">
                + Complete the look →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
