'use client'

import { useState, useEffect } from 'react'

const STEPS = [
  {
    q: "What's your everyday style?",
    opts: ['Casual & relaxed', 'Smart casual', 'Streetwear', 'Smart / formal'],
  },
  {
    q: 'Which colours do you gravitate towards?',
    opts: ['Neutrals & earthy tones', 'Bold & bright', 'Monochrome', 'Mix of everything'],
  },
  {
    q: "What's your budget per item?",
    opts: ['Under €30', '€30 – €80', '€80 – €150', 'No limit'],
  },
  {
    q: 'Which stores do you shop most?',
    opts: ['Zara / Mango', 'ASOS / Boohoo', 'Vinted / Depop', 'All of them'],
  },
  {
    q: 'Are you shopping for a specific occasion?',
    opts: ['Just everyday wear', 'Going out / events', 'Work / office', 'Refresh my whole wardrobe'],
  },
]

export default function StyleQuiz() {
  const [visible, setVisible] = useState(false)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<(string | null)[]>(Array(STEPS.length).fill(null))

  useEffect(() => {
    if (!localStorage.getItem('drape-quiz-done')) setVisible(true)
  }, [])

  if (!visible) return null

  const current = STEPS[step]
  const selected = answers[step]
  const isLast = step === STEPS.length - 1

  const pick = (opt: string) => {
    const next = [...answers]
    next[step] = opt
    setAnswers(next)
  }

  const advance = () => {
    if (!selected) return
    if (!isLast) {
      setStep(step + 1)
    } else {
      localStorage.setItem('drape-quiz-done', '1')
      setVisible(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-deep/50 flex items-center justify-center z-[100]">
      <div className="bg-warm-white rounded-[20px] p-10 w-[520px] max-w-[95vw]">
        <div className="font-serif text-[28px] font-light text-deep text-center mb-1.5">
          dr<span className="text-mocha">ā</span>pe
        </div>
        <p className="text-center text-[13px] text-taupe mb-8">
          Let&apos;s personalise your experience — 5 quick questions
        </p>

        {/* Progress dots */}
        <div className="flex gap-1.5 justify-center mb-6">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-colors duration-200 ${i <= step ? 'bg-deep' : 'bg-stone'}`}
            />
          ))}
        </div>

        <div className="font-serif text-[22px] font-light text-deep mb-5 text-center">
          {current.q}
        </div>

        <div className="grid grid-cols-2 gap-2.5 mb-7">
          {current.opts.map((opt) => (
            <button
              key={opt}
              onClick={() => pick(opt)}
              className={`px-4 py-3.5 border rounded-[10px] text-[13px] cursor-pointer transition-all duration-150 text-center font-sans ${
                selected === opt
                  ? 'border-deep bg-deep text-warm-white'
                  : 'border-stone text-bark hover:border-taupe'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        <button
          onClick={advance}
          disabled={!selected}
          className="w-full bg-deep text-warm-white border-none py-3.5 rounded-[10px] font-sans text-sm font-medium cursor-pointer hover:bg-bark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {isLast ? 'Get Started →' : 'Continue →'}
        </button>
      </div>
    </div>
  )
}
