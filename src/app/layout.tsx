import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'
import Topbar from '@/components/layout/Topbar'
import Sidebar from '@/components/layout/Sidebar'
import StyleQuiz from '@/components/StyleQuiz'

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
})

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500'],
})

export const metadata: Metadata = {
  title: 'drāpe — Virtual Try-On',
  description: 'Try on thousands of pieces from top stores on your own body, in seconds.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="min-h-screen bg-cream flex items-center justify-center p-5 font-sans text-deep">
        <StyleQuiz />
        <div className="flex flex-col h-[90vh] max-h-[900px] w-full max-w-[1200px] bg-warm-white rounded-2xl overflow-hidden shadow-[0_4px_60px_rgba(44,34,24,0.12)]">
          <Topbar />
          <div className="flex flex-1 overflow-hidden">
            <Sidebar />
            <div className="flex-1 overflow-y-auto overflow-x-hidden custom-scroll">
              {children}
            </div>
          </div>
        </div>
      </body>
    </html>
  )
}
