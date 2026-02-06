'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MapPin,
  Bell,
  User,
  LogIn,
  LogOut,
  Search,
  Menu,
  X,
} from 'lucide-react'
import clsx from 'clsx'

interface HeaderProps {
  isLoggedIn: boolean
  onLoginToggle: () => void
  alertCount: number
}

export default function Header({
  isLoggedIn,
  onLoginToggle,
  alertCount,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full animate-pulse-slow" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">
                <span className="gradient-text">QOZ</span>{' '}
                <span className="text-white/90">Land Finder</span>
              </h1>
              <p className="text-[10px] text-white/40 -mt-0.5 tracking-wider uppercase">
                Alpharetta, GA Region
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-2">
            <NavPill icon={<Search className="w-3.5 h-3.5" />} label="Search" active />
            <NavPill icon={<MapPin className="w-3.5 h-3.5" />} label="Map View" />
            <div className="relative">
              <NavPill icon={<Bell className="w-3.5 h-3.5" />} label="Alerts" />
              {alertCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-[10px] font-bold rounded-full flex items-center justify-center">
                  {alertCount}
                </span>
              )}
            </div>
          </nav>

          {/* Auth + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onLoginToggle}
              className={clsx(
                'hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all',
                isLoggedIn
                  ? 'glass text-white/70 hover:text-white'
                  : 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25'
              )}
            >
              {isLoggedIn ? (
                <>
                  <User className="w-4 h-4" />
                  <span>Account</span>
                  <LogOut className="w-3.5 h-3.5 ml-1 opacity-50" />
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  <span>Sign In</span>
                </>
              )}
            </motion.button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg glass"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-white/[0.06]"
          >
            <div className="p-4 space-y-2">
              <MobileNavItem icon={<Search className="w-4 h-4" />} label="Search" active />
              <MobileNavItem icon={<MapPin className="w-4 h-4" />} label="Map View" />
              <MobileNavItem
                icon={<Bell className="w-4 h-4" />}
                label="Alerts"
                badge={alertCount}
              />
              <button
                onClick={onLoginToggle}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 text-sm"
              >
                {isLoggedIn ? (
                  <LogOut className="w-4 h-4" />
                ) : (
                  <LogIn className="w-4 h-4" />
                )}
                {isLoggedIn ? 'Sign Out' : 'Sign In'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function NavPill({
  icon,
  label,
  active,
}: {
  icon: React.ReactNode
  label: string
  active?: boolean
}) {
  return (
    <button
      className={clsx(
        'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
        active
          ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/30'
          : 'text-white/50 hover:text-white/80 hover:bg-white/[0.04]'
      )}
    >
      {icon}
      {label}
    </button>
  )
}

function MobileNavItem({
  icon,
  label,
  active,
  badge,
}: {
  icon: React.ReactNode
  label: string
  active?: boolean
  badge?: number
}) {
  return (
    <button
      className={clsx(
        'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all',
        active
          ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/30'
          : 'text-white/60 hover:bg-white/[0.04]'
      )}
    >
      {icon}
      {label}
      {badge !== undefined && badge > 0 && (
        <span className="ml-auto w-5 h-5 bg-red-500 text-[10px] font-bold rounded-full flex items-center justify-center">
          {badge}
        </span>
      )}
    </button>
  )
}
