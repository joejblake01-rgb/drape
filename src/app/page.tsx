import Link from 'next/link'
import { SWATCHES } from '@/lib/swatches'

const PRICE_DROPS = [
  { color: SWATCHES.navy,  name: 'Linen Relaxed Blazer',    store: 'Zara', now: '€54.95', was: '€69.95' },
  { color: SWATCHES.camel, name: 'Oversized Cord Shirt',     store: 'ASOS', now: '£28.00', was: '£38.00' },
  { color: SWATCHES.sand,  name: 'Structured Sand Trench',   store: 'Zara', now: '€99.00', was: '€129.00' },
]

const TRENDING = [
  { brand: 'Zara',    name: 'Relaxed Linen Blazer',   price: '€69.95', color: SWATCHES.navy,   badge: { label: '🔥 Hot',  cls: 'bg-clay/90 text-[#5C2A10]' } },
  { brand: 'ASOS',    name: 'Oversized Cord Shirt',    price: '£38.00', color: SWATCHES.camel,  badge: { label: '✨ New',  cls: 'bg-sage/90 text-[#2C4A24]' } },
  { brand: 'Vinted',  name: 'Vintage Cream Knit',      price: '€22.00', color: SWATCHES.cream,  badge: null },
  { brand: 'Bershka', name: 'Cargo Wide-Leg Trouser',  price: '€35.99', color: SWATCHES.olive,  badge: { label: '✨ New',  cls: 'bg-sage/90 text-[#2C4A24]' } },
]

const QUICK = [
  { href: '/avatar',   title: 'Scan My Body',     desc: 'Upload photos to generate your 3D avatar', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-[18px] h-[18px]"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg> },
  { href: '/discover', title: 'Discover Pieces',  desc: 'Browse 50,000+ items across top stores',  icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-[18px] h-[18px]"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg> },
  { href: '/wardrobe', title: 'Build an Outfit',  desc: 'Mix & match your saved pieces',            icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-[18px] h-[18px]"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/></svg> },
  { href: '/alerts',   title: 'Price Alerts',     desc: '3 items dropped in price today',           icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-[18px] h-[18px]"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg> },
]

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <div
        className="px-10 pt-10 pb-10 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg,#E8E4DC 0%,#F5F2EC 100%)' }}
      >
        <div className="absolute -top-10 -right-10 w-80 h-80 pointer-events-none"
          style={{ background: 'radial-gradient(circle,rgba(196,189,176,0.4) 0%,transparent 70%)' }} />
        <p className="text-[11px] tracking-[0.14em] uppercase text-mocha font-medium mb-3">Personalised for your style</p>
        <h1 className="font-serif text-[44px] font-light leading-[1.1] text-deep mb-3.5">
          Wear it before<br />you <em className="italic text-mocha not-italic">buy it.</em>
        </h1>
        <p className="text-[13.5px] text-bark max-w-[380px] leading-[1.7] mb-7">
          Try on thousands of pieces from Zara, ASOS, Vinted and more — on your own body, in seconds.
        </p>
        <div className="flex gap-3">
          <Link href="/avatar" className="bg-deep text-warm-white px-6 py-3 rounded-lg text-[13.5px] font-medium hover:bg-bark transition-colors">Build My Avatar</Link>
          <Link href="/discover" className="bg-transparent text-deep border border-taupe px-6 py-3 rounded-lg text-[13.5px] hover:border-bark hover:bg-stone transition-colors">Browse Clothes</Link>
        </div>
      </div>

      <div className="px-10 py-7">
        {/* Quick Actions */}
        <div className="flex items-center justify-between mb-[18px]">
          <span className="font-serif text-[22px] font-normal text-deep">Quick Actions</span>
        </div>
        <div className="grid grid-cols-4 gap-3 mb-8">
          {QUICK.map((c) => (
            <Link key={c.href} href={c.href}
              className="bg-warm-white border border-stone rounded-xl p-4 flex flex-col gap-2 cursor-pointer hover:border-taupe hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(44,34,24,0.07)] transition-all duration-200"
            >
              <div className="w-[38px] h-[38px] rounded-[9px] bg-stone flex items-center justify-center text-bark">{c.icon}</div>
              <h4 className="text-[13px] font-medium text-deep">{c.title}</h4>
              <p className="text-[11.5px] text-mocha leading-[1.5]">{c.desc}</p>
            </Link>
          ))}
        </div>

        {/* Price Drops */}
        <div className="flex items-center justify-between mb-[18px]">
          <span className="font-serif text-[22px] font-normal text-deep">Price Drops Today</span>
          <Link href="/alerts" className="text-xs text-mocha tracking-[0.04em]">See all →</Link>
        </div>
        <div className="bg-cream rounded-xl px-5 py-1 mb-8">
          {PRICE_DROPS.map((item) => (
            <div key={item.name} className="flex items-center justify-between gap-3 py-2.5 border-b border-stone last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg shrink-0" style={{ background: item.color }} />
                <div>
                  <div className="text-[13px] text-deep">{item.name}</div>
                  <div className="text-[11px] text-taupe">{item.store}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[13px] font-medium" style={{ color: '#3A6B3A' }}>{item.now} ↓</div>
                <div className="text-[11px] text-taupe line-through">{item.was}</div>
              </div>
              <span className="text-sm cursor-pointer opacity-50 hover:opacity-100 transition-opacity">🔔</span>
            </div>
          ))}
        </div>

        {/* Trending */}
        <div className="flex items-center justify-between mb-[18px]">
          <span className="font-serif text-[22px] font-normal text-deep">Trending Now</span>
          <Link href="/discover" className="text-xs text-mocha tracking-[0.04em]">See all →</Link>
        </div>
        <div className="grid grid-cols-4 gap-3.5">
          {TRENDING.map((item) => (
            <Link key={item.name} href="/tryon"
              className="rounded-xl overflow-hidden cursor-pointer relative hover:-translate-y-0.5 transition-transform duration-200"
              style={{ background: '#E8E4DC' }}
            >
              <div className="w-full aspect-[3/4] relative" style={{ background: item.color }}>
                <span className="absolute top-2.5 right-2.5 bg-deep text-warm-white text-[9px] px-2 py-1 rounded-full tracking-[0.06em] uppercase">Try On</span>
                {item.badge && (
                  <span className={`absolute top-2.5 left-2.5 text-[9px] px-2 py-[3px] rounded-[10px] font-medium ${item.badge.cls}`}>
                    {item.badge.label}
                  </span>
                )}
              </div>
              <div className="px-2.5 pb-3 pt-2">
                <div className="text-[10px] text-mocha tracking-[0.06em] uppercase">{item.brand}</div>
                <div className="text-[13px] text-deep my-0.5">{item.name}</div>
                <div className="text-[12.5px] text-bark font-medium">{item.price}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
