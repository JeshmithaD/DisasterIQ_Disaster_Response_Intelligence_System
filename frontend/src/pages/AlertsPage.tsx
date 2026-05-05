import { motion, AnimatePresence } from 'framer-motion'
import { PageHeader, Badge } from '@/components/shared'
import { Check, Filter } from 'lucide-react'
import { useState } from 'react'
import { getRelativeTime, getDisasterIcon } from '@/lib/utils'

const initialAlerts = [
  { id: 1, type: 'earthquake', title: 'Magnitude 6.2 earthquake — Gujarat', level: 'critical', time: Date.now() - 300000, read: false },
  { id: 2, type: 'flood', title: 'Heavy flooding in coastal Kerala', level: 'high', time: Date.now() - 1800000, read: false },
  { id: 3, type: 'fire', title: 'Wildfire near Rajasthan village', level: 'medium', time: Date.now() - 3600000, read: true },
  { id: 4, type: 'hurricane', title: 'Cyclone warning — Chennai coast', level: 'high', time: Date.now() - 7200000, read: false },
  { id: 5, type: 'flood', title: 'River levels rising — Assam', level: 'low', time: Date.now() - 14400000, read: true },
  { id: 6, type: 'earthquake', title: 'Minor tremor detected near Delhi', level: 'low', time: Date.now() - 28800000, read: true },
]

const levelMap: Record<string, 'danger' | 'warning' | 'success' | 'info'> = {
  critical: 'danger', high: 'warning', medium: 'info', low: 'success',
}

export default function AlertsPage() {
  const [alerts, setAlerts] = useState(initialAlerts)
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? alerts
    : filter === 'unread' ? alerts.filter((a) => !a.read)
    : alerts.filter((a) => a.level === filter)

  const markRead = (id: number) => {
    setAlerts((prev) => prev.map((a) => a.id === id ? { ...a, read: true } : a))
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageHeader title="Alerts" subtitle="Emergency notifications and alert management" />

      {/* Hero */}
      <motion.div
        className="relative rounded-2xl overflow-hidden mb-6 h-40"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <img src="/images/hurricane-disaster.png" alt="Hurricane" className="w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay flex items-center px-8">
          <div className="text-white">
            <h3 className="text-xl font-bold">{alerts.filter(a => !a.read).length} Unread Alerts</h3>
            <p className="text-white/80 text-sm">Stay informed about active emergency notifications</p>
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <div className="flex items-center gap-2 mb-6 flex-wrap">
        <Filter className="w-4 h-4 text-[var(--color-text-muted)]" />
        {['all', 'unread', 'critical', 'high', 'medium', 'low'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all capitalize border ${
              filter === f
                ? 'bg-[#DC2626] text-white border-[#DC2626]'
                : 'bg-white text-[var(--color-text-secondary)] border-[var(--color-border-default)] hover:border-[#DC2626] hover:text-[#DC2626]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Alerts list */}
      <div className="space-y-3">
        <AnimatePresence>
          {filtered.map((alert, i) => (
            <motion.div
              key={alert.id}
              className={`glass-card p-4 flex items-center gap-4 cursor-pointer group transition-all ${
                !alert.read ? 'border-l-4' : ''
              }`}
              style={!alert.read ? { borderLeftColor: alert.level === 'critical' ? '#DC2626' : alert.level === 'high' ? '#B91C1C' : '#4B5563' } : {}}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => markRead(alert.id)}
            >
              <span className="text-2xl">{getDisasterIcon(alert.type)}</span>
              <div className="flex-1 min-w-0">
                <p className={`text-sm truncate ${!alert.read ? 'font-bold text-[var(--color-text-primary)]' : 'text-[var(--color-text-secondary)]'}`}>
                  {alert.title}
                </p>
                <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{getRelativeTime(alert.time)}</p>
              </div>
              <Badge variant={levelMap[alert.level]} pulse={!alert.read && alert.level === 'critical'}>
                {alert.level}
              </Badge>
              {!alert.read && (
                <motion.button
                  className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => { e.stopPropagation(); markRead(alert.id) }}
                >
                  <Check className="w-4 h-4" />
                </motion.button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
