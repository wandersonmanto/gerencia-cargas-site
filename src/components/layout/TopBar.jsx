import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'

export function TopBar({ title, subtitle }) {
  const [searchQuery, setSearchQuery] = useState('')
  const { user } = useAuthStore()
  const navigate = useNavigate()

  return (
    <header className="fixed top-0 right-0 left-64 h-16 bg-surface/80 backdrop-blur-xl flex items-center justify-between px-8 z-40 border-b border-outline-variant/10">
      {/* Left: title or search */}
      {title ? (
        <div>
          <h1 className="font-headline font-bold text-xl text-on-surface tracking-tight">{title}</h1>
          {subtitle && <p className="text-xs text-on-surface-variant">{subtitle}</p>}
        </div>
      ) : (
        <div className="relative flex-1 max-w-md">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-[20px] pointer-events-none">
            search
          </span>
          <input
            type="text"
            placeholder="Buscar SKU ou produto..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-surface-container-lowest border border-outline-variant/20 rounded-full text-sm font-body text-on-surface placeholder:text-outline/50 focus:outline-none focus:ring-2 focus:ring-primary/15 transition-all"
          />
        </div>
      )}

      {/* Right: actions */}
      <div className="flex items-center gap-3 ml-4">
        <button className="relative p-2 rounded-full hover:bg-surface-container transition-colors text-on-surface-variant">
          <span className="material-symbols-outlined text-[22px]">notifications</span>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full border-2 border-surface" />
        </button>
        <button className="p-2 rounded-full hover:bg-surface-container transition-colors text-on-surface-variant">
          <span className="material-symbols-outlined text-[22px]">help</span>
        </button>
        <button className="p-2 rounded-full hover:bg-surface-container transition-colors text-on-surface-variant">
          <span className="material-symbols-outlined text-[22px]">settings</span>
        </button>
        {user?.photoURL ? (
          <img
            src={user.photoURL}
            alt="Perfil"
            className="w-8 h-8 rounded-full object-cover ring-2 ring-surface-container cursor-pointer ml-1"
          />
        ) : (
          <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center text-sm font-bold font-headline cursor-pointer ml-1">
            {user?.email?.charAt(0).toUpperCase() || 'U'}
          </div>
        )}
      </div>
    </header>
  )
}
