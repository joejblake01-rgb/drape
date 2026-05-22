export default function Topbar() {
  return (
    <div className="h-16 bg-warm-white border-b border-stone flex items-center justify-between px-6 shrink-0">
      <div className="font-serif text-[22px] font-normal tracking-[0.08em] text-deep">
        dr<span className="text-mocha">ā</span>pe
      </div>
      <div className="flex items-center gap-3.5">
        {/* Bell — with notification dot */}
        <button className="w-9 h-9 rounded-full flex items-center justify-center text-bark hover:bg-stone transition-colors relative">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
            <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span className="absolute top-1.5 right-1.5 w-[7px] h-[7px] rounded-full bg-clay border-[1.5px] border-warm-white" />
        </button>
        {/* Heart */}
        <button className="w-9 h-9 rounded-full flex items-center justify-center text-bark hover:bg-stone transition-colors">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
            <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
        {/* Share */}
        <button className="w-9 h-9 rounded-full flex items-center justify-center text-bark hover:bg-stone transition-colors">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
            <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
          </svg>
        </button>
        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-mocha flex items-center justify-center text-xs text-warm-white font-medium cursor-pointer select-none">
          JO
        </div>
      </div>
    </div>
  )
}
