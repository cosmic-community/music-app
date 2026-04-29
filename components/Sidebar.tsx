'use client'

import Link from 'next/link'
import { Home, Music, Disc, Users, ListMusic, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/artists', label: 'Artists', icon: Users },
    { href: '/albums', label: 'Albums', icon: Disc },
    { href: '/tracks', label: 'Tracks', icon: Music },
    { href: '/playlists', label: 'Playlists', icon: ListMusic },
  ]

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-surface rounded-lg"
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-surface border-r border-surface-light z-40 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center text-2xl">
              🎵
            </div>
            <span className="text-2xl font-bold gradient-text">Harmony</span>
          </Link>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-surface-light transition-colors"
                >
                  <Icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </Link>
              )
            })}
          </nav>
        </div>

        <div className="absolute bottom-6 left-6 right-6">
          <div className="p-4 rounded-xl bg-gradient-to-br from-primary to-accent">
            <p className="text-sm font-semibold text-white mb-1">Premium</p>
            <p className="text-xs text-white/80">Unlimited access to all features</p>
          </div>
        </div>
      </aside>
    </>
  )
}