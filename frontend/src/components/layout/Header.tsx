import { motion } from 'framer-motion'
import { useUIStore, useRealtimeStore } from '@/store'
import {
  Bell, Search, Menu, Wifi, WifiOff, Settings,
} from 'lucide-react'

export default function Header() {
  const { toggleSidebar, setNotificationDrawer } = useUIStore()
  const { alerts, connected } = useRealtimeStore()
  const unreadCount = alerts.filter((a) => !a.is_read).length

  return (
    <motion.header
      className="sticky top-0 z-30 h-16 border-b border-[var(--color-border-default)] bg-white/90 backdrop-blur-xl flex items-center justify-between px-6"
      initial={{ y: -64 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {/* Left section */}
      <div className="flex items-center gap-4">
        <motion.button
          onClick={toggleSidebar}
          className="lg:hidden p-2 rounded-xl hover:bg-gray-100 text-[var(--color-text-secondary)]"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Menu className="w-5 h-5" />
        </motion.button>

        {/* Search bar */}
        <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-default)] min-w-[320px]">
          <Search className="w-4 h-4 text-[var(--color-text-muted)]" />
          <input
            type="text"
            placeholder="Search disasters, resources, alerts..."
            className="bg-transparent text-sm text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] outline-none w-full"
          />
          <kbd className="hidden lg:inline text-[10px] px-1.5 py-0.5 rounded bg-white text-[var(--color-text-muted)] font-mono border border-[var(--color-border-default)]">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-3">
        {/* Connection status */}
        <motion.div
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${
            connected
              ? 'bg-green-50 text-green-600 border border-green-200'
              : 'bg-red-50 text-red-600 border border-red-200'
          }`}
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {connected ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
          {connected ? 'Live' : 'Offline'}
        </motion.div>

        {/* Settings */}
        <motion.button
          className="p-2 rounded-xl hover:bg-gray-100 text-[var(--color-text-secondary)]"
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <Settings className="w-5 h-5" />
        </motion.button>

        {/* Notifications */}
        <motion.button
          className="relative p-2 rounded-xl hover:bg-gray-100 text-[var(--color-text-secondary)]"
          onClick={() => setNotificationDrawer(true)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <motion.span
              className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center text-[10px] font-bold bg-[#DC2626] text-white rounded-full px-1"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            >
              {unreadCount > 9 ? '9+' : unreadCount}
            </motion.span>
          )}
        </motion.button>

        {/* User avatar */}
        <motion.div
          className="w-9 h-9 rounded-full bg-gradient-to-br from-[#DC2626] to-[#E11D48] flex items-center justify-center text-sm font-bold text-white cursor-pointer shadow-md"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          A
        </motion.div>
      </div>
    </motion.header>
  )
}
