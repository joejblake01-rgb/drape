'use client'

import { useState } from 'react'
import Link from 'next/link'

const SKIN_TONES = ['#F5D5B8', '#E8B88A', '#C68642', '#8D5524', '#4A2912']

const MEASUREMENTS = [
  { label: 'Height', value: '180 cm' },
  { label: 'Weight', value: '78 kg' },
  { label: 'Chest',  value: '96 cm' },
  { label: 'Waist',  value: '82 cm' },
  { label: 'Hips',   value: '98 cm' },
  { label: 'Inseam', value: '81 cm' },
]

export default function AvatarPage() {
  const [buildMethod, setBuildMethod] = useState<'scan' | 'manual'>('scan')
  const [skinTone, setSkinTone] = useState(SKIN_TONES[1])

  return (
    <div className="flex h-full">
      {/* Left sidebar */}
      <div className="w-[250px] border-r border-stone px-[18px] py-[22px] overflow-y-auto flex-shrink-0 custom-scroll">
        <p className="text-[11px] tracking-[0.1em] uppercase text-taupe mb-2.5 font-medium">Build Method</p>

        {/* Tabs */}
        <div className="flex gap-1 mb-4">
          {(['scan', 'manual'] as const).map((method) => (
            <button
              key={method}
              onClick={() => setBuildMethod(method)}
              className={`flex-1 py-[7px] px-1 text-center rounded-lg text-xs cursor-pointer transition-all duration-150 border ${
                buildMethod === method
                  ? 'bg-deep text-warm-white border-transparent'
                  : 'text-bark border-transparent hover:border-stone'
              }`}
            >
              {method === 'scan' ? '📷 Scan' : '✏️ Manual'}
            </button>
          ))}
        </div>

        {/* Upload zones */}
        {[
          { title: 'Upload front photo', hint: 'Standing, arms out, neutral background' },
          { title: 'Upload side photo',  hint: 'Optional — improves depth accuracy' },
        ].map((zone) => (
          <div
            key={zone.title}
            className="border-[1.5px] border-dashed border-taupe rounded-xl px-4 py-5 text-center cursor-pointer mb-3.5 hover:border-mocha hover:bg-taupe/5 transition-all duration-200"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="#C4BDB0" strokeWidth="1.5" className="w-6 h-6 mx-auto mb-2.5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            <p className="text-[12.5px] text-mocha leading-[1.5]">
              {zone.title}<br />
              <span className="text-[11px] text-taupe">{zone.hint}</span>
            </p>
          </div>
        ))}

        {/* Skin tone */}
        <p className="text-[11px] tracking-[0.1em] uppercase text-taupe mb-2.5 font-medium mt-1">Skin Tone</p>
        <div className="flex gap-2.5 mb-4">
          {SKIN_TONES.map((tone) => (
            <button
              key={tone}
              onClick={() => setSkinTone(tone)}
              className="w-[30px] h-[30px] rounded-full cursor-pointer transition-transform duration-150"
              style={{
                background: tone,
                border: skinTone === tone ? '2px solid #2C2218' : '2px solid transparent',
                transform: skinTone === tone ? 'scale(1.12)' : 'scale(1)',
              }}
            />
          ))}
        </div>

        {/* Measurements */}
        <p className="text-[11px] tracking-[0.1em] uppercase text-taupe mb-1 font-medium">Measurements</p>
        {MEASUREMENTS.map((m, i) => (
          <div
            key={m.label}
            className={`flex items-center justify-between py-2 ${i < MEASUREMENTS.length - 1 ? 'border-b border-stone' : ''}`}
          >
            <span className="text-[13px] text-bark">{m.label}</span>
            <span className="text-[13px] font-medium text-deep">{m.value}</span>
          </div>
        ))}
      </div>

      {/* Main avatar area */}
      <div className="flex-1 flex flex-col items-center justify-start py-7 px-7 bg-cream">
        <div className="text-center mb-5">
          <div className="font-serif text-2xl font-light text-deep mb-1">Your Avatar</div>
          <div className="text-xs text-taupe">Rotate · Zoom · Customise</div>
        </div>

        {/* SVG Figure */}
        <div className="w-[200px] h-[380px] mx-auto mb-5">
          <svg width="200" height="380" viewBox="0 0 180 360" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="90" cy="40" rx="24" ry="28" fill={skinTone} stroke="#C4906B" strokeWidth="0.5"/>
            <ellipse cx="90" cy="22" rx="24" ry="14" fill="#3D2B1A"/>
            <rect x="82" y="64" width="16" height="14" fill={skinTone}/>
            <path d="M50 78 Q60 72 82 76 L82 150 L50 150 Z" fill="#C4BDB0" stroke="#A8A098" strokeWidth="0.5"/>
            <path d="M130 78 Q120 72 98 76 L98 150 L130 150 Z" fill="#C4BDB0" stroke="#A8A098" strokeWidth="0.5"/>
            <rect x="82" y="76" width="16" height="74" fill="#D4CEC8" stroke="#A8A098" strokeWidth="0.5"/>
            <path d="M82 76 L90 90 L98 76" fill="none" stroke="#A8A098" strokeWidth="1"/>
            <path d="M50 78 Q36 110 40 145" fill="none" stroke={skinTone} strokeWidth="14" strokeLinecap="round"/>
            <path d="M130 78 Q144 110 140 145" fill="none" stroke={skinTone} strokeWidth="14" strokeLinecap="round"/>
            <path d="M56 150 L82 150 L80 240 L60 240 Z" fill="#5A6A7A" stroke="#4A5A6A" strokeWidth="0.5"/>
            <path d="M98 150 L124 150 L120 240 L100 240 Z" fill="#5A6A7A" stroke="#4A5A6A" strokeWidth="0.5"/>
            <rect x="56" y="148" width="68" height="8" rx="2" fill="#3D2B1A"/>
            <rect x="86" y="149" width="8" height="6" rx="1" fill="#8C7B6B"/>
            <rect x="60" y="240" width="20" height="60" rx="6" fill={skinTone}/>
            <rect x="100" y="240" width="20" height="60" rx="6" fill={skinTone}/>
            <ellipse cx="70" cy="305" rx="18" ry="8" fill="#2C2218"/>
            <ellipse cx="110" cy="305" rx="18" ry="8" fill="#2C2218"/>
            <circle cx="82" cy="42" r="2.5" fill="#5C3A1A"/>
            <circle cx="98" cy="42" r="2.5" fill="#5C3A1A"/>
            <path d="M85 52 Q90 56 95 52" fill="none" stroke="#5C3A1A" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>

        {/* Controls */}
        <div className="flex gap-2 mb-[18px] w-full max-w-[340px]">
          <button className="flex-1 py-2.5 rounded-lg text-[13px] cursor-pointer transition-all duration-150 text-center font-sans bg-transparent text-deep border border-taupe hover:border-bark">
            ↺ Rotate
          </button>
          <Link
            href="/discover"
            className="flex-1 py-2.5 rounded-lg text-[13px] cursor-pointer transition-all duration-150 text-center font-sans bg-deep text-warm-white border-none hover:bg-bark"
          >
            Browse Clothes →
          </Link>
        </div>

        {/* Stats */}
        <div className="bg-warm-white border border-stone rounded-xl p-4 w-full max-w-[340px]">
          <div className="flex gap-4">
            {[
              { val: 'M',    label: 'Shirt'  },
              { val: '32',   label: 'Waist'  },
              { val: '32',   label: 'Inseam' },
              { val: 'UK 9', label: 'Shoe'   },
            ].map((s) => (
              <div key={s.label} className="text-center flex-1">
                <span className="block font-serif text-[20px] font-light text-deep">{s.val}</span>
                <div className="text-[10px] text-taupe uppercase tracking-[0.08em]">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
