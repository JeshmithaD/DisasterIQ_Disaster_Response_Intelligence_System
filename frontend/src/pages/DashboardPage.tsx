import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { StatCard, Badge, PageHeader } from '@/components/shared'
import {
  AlertTriangle, Package, Users, Shield,
  Brain, Clock, ChevronRight, MapPin, Activity
} from 'lucide-react'
import { getDisasterIcon, getRelativeTime } from '@/lib/utils'
import { disasterApi } from '@/api/client'

const severityMap: Record<string, 'danger' | 'warning' | 'success' | 'info'> = {
  critical: 'danger',
  high: 'warning',
  medium: 'info',
  low: 'success',
}

export default function DashboardPage() {
  const [disasters, setDisasters] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    disasterApi.getAll({ limit: 20 })
      .then(res => {
        setDisasters(res.data)
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const stats = [
    { title: 'Active Disasters', value: loading ? '...' : disasters.length.toString(), icon: <AlertTriangle className="w-5 h-5" />, trend: { value: 'Live', positive: false }, color: '#DC2626' },
    { title: 'Resources Deployed', value: '3.8K', icon: <Package className="w-5 h-5" />, trend: { value: '12.5%', positive: true }, color: '#B91C1C' },
    { title: 'People Affected', value: '284.5K', icon: <Users className="w-5 h-5" />, trend: { value: '3.2%', positive: false }, color: '#991B1B' },
    { title: 'Response Teams', value: '156', icon: <Shield className="w-5 h-5" />, trend: { value: '5.1%', positive: true }, color: '#7F1D1D' },
    { title: 'AI Predictions', value: '47', icon: <Brain className="w-5 h-5" />, trend: { value: '22%', positive: true }, color: '#4B5563' },
    { title: 'Avg Response Time', value: '14', icon: <Clock className="w-5 h-5" />, trend: { value: '18.5%', positive: false }, color: '#111827' },
  ]

  const recentAlerts = disasters.slice(0, 5).map(d => ({
    id: d.id,
    type: d.type,
    message: d.description || `Severity ${d.severity} ${d.type}`,
    location: d.location_name,
    severity: d.severity,
    time: d.created_at,
  }))

  const liveActivities = disasters.slice(0, 5).map(d => ({
    icon: <Activity className="w-4 h-4 text-red-500" />,
    text: `New ${d.type} logged at ${d.location_name}`,
    time: getRelativeTime(d.created_at)
  }))


  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
      <PageHeader
        title="Command Center"
        subtitle="Real-time disaster monitoring and response intelligence"
        action={
          <button className="btn-primary flex items-center gap-2 text-sm">
            + Report Incident
          </button>
        }
      />

      {/* Hero Banner with disaster image */}
      <motion.div
        className="relative rounded-2xl overflow-hidden mb-8 h-48"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <img
          src="/images/emergency-ops.png"
          alt="Emergency Operations Center"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay flex items-center px-8">
          <div className="text-white">
            <h3 className="text-2xl font-bold">Live Emergency Feed Active</h3>
            <p className="text-white/80 mt-1">{loading ? 'Syncing...' : disasters.length} live incidents being monitored worldwide</p>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              trend={stat.trend}
              accentColor={stat.color}
            />
          </motion.div>
        ))}
      </div>

      {/* Recent Alerts + Live Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Alerts */}
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-[var(--color-text-primary)]">Recent Alerts</h3>
            <Badge variant="danger" pulse>1 Critical</Badge>
          </div>
          <div className="space-y-3">
            {recentAlerts.map((alert, i) => (
              <motion.div
                key={alert.id}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-[var(--color-bg-tertiary)] transition-colors cursor-pointer border border-transparent hover:border-[var(--color-border-default)]"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <span className="text-2xl">{getDisasterIcon(alert.type)}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[var(--color-text-primary)] truncate">{alert.message}</p>
                  <p className="text-xs text-[var(--color-text-muted)] flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3" /> {alert.location}
                  </p>
                </div>
                <Badge variant={severityMap[alert.severity]}>{alert.severity}</Badge>
                <span className="text-xs text-[var(--color-text-muted)] whitespace-nowrap">{getRelativeTime(alert.time)}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Live Activity */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-4">Live Activity</h3>
          <div className="space-y-4">
            {liveActivities.map((activity, i) => (
              <motion.div
                key={i}
                className="flex items-start gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <span className="text-lg flex-shrink-0 mt-0.5">{activity.icon}</span>
                <div>
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">{activity.text}</p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{activity.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-[var(--color-border-default)] flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gray-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gray-500" />
            </span>
            <span className="text-xs text-[var(--color-text-muted)]">Streaming live updates</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
