import { motion } from 'framer-motion'
import { PageHeader, Badge } from '@/components/shared'
import { getSeverityColor, getDisasterIcon, getRelativeTime } from '@/lib/utils'

const disasters = [
  { id: 1, type: 'earthquake', location: 'Gujarat, India', severity: 'critical', status: 'active', affected: 45000, time: Date.now() - 300000 },
  { id: 2, type: 'flood', location: 'Kerala, India', severity: 'high', status: 'active', affected: 32000, time: Date.now() - 1800000 },
  { id: 3, type: 'fire', location: 'Rajasthan, India', severity: 'medium', status: 'monitoring', affected: 8000, time: Date.now() - 3600000 },
  { id: 4, type: 'hurricane', location: 'Chennai, India', severity: 'high', status: 'active', affected: 28000, time: Date.now() - 7200000 },
  { id: 5, type: 'flood', location: 'Assam, India', severity: 'low', status: 'monitoring', affected: 5000, time: Date.now() - 14400000 },
  { id: 6, type: 'earthquake', location: 'Delhi, India', severity: 'medium', status: 'resolved', affected: 3000, time: Date.now() - 28800000 },
]

const severityMap: Record<string, 'danger' | 'warning' | 'success' | 'info'> = {
  critical: 'danger', high: 'warning', medium: 'info', low: 'success',
}

const statusMap: Record<string, 'danger' | 'warning' | 'success'> = {
  active: 'danger', monitoring: 'warning', resolved: 'success',
}

export default function DisastersPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageHeader title="Live Monitoring" subtitle="Active disaster events and incident tracking" />

      {/* Hero image */}
      <motion.div
        className="relative rounded-2xl overflow-hidden mb-6 h-40"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <img src="/images/earthquake-disaster.png" alt="Earthquake disaster" className="w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay flex items-center px-8">
          <div className="text-white">
            <h3 className="text-xl font-bold">6 Active Incidents</h3>
            <p className="text-white/80 text-sm">Monitoring across India in real-time</p>
          </div>
        </div>
      </motion.div>

      <div className="glass-card overflow-hidden">
        <table className="w-full data-table">
          <thead>
            <tr>
              <th className="text-left px-6 py-3">Type</th>
              <th className="text-left px-6 py-3">Location</th>
              <th className="text-left px-6 py-3">Severity</th>
              <th className="text-left px-6 py-3">Status</th>
              <th className="text-left px-6 py-3">Affected</th>
              <th className="text-left px-6 py-3">Time</th>
            </tr>
          </thead>
          <tbody>
            {disasters.map((d, i) => (
              <motion.tr
                key={d.id}
                className="cursor-pointer"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <td className="px-6 py-4">
                  <span className="flex items-center gap-2 text-sm font-medium text-[var(--color-text-primary)]">
                    <span className="text-xl">{getDisasterIcon(d.type)}</span>
                    <span className="capitalize">{d.type}</span>
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-[var(--color-text-secondary)]">{d.location}</td>
                <td className="px-6 py-4"><Badge variant={severityMap[d.severity]}>{d.severity}</Badge></td>
                <td className="px-6 py-4"><Badge variant={statusMap[d.status]} pulse={d.status === 'active'}>{d.status}</Badge></td>
                <td className="px-6 py-4 text-sm font-semibold text-[var(--color-text-primary)]">{d.affected.toLocaleString()}</td>
                <td className="px-6 py-4 text-xs text-[var(--color-text-muted)]">{getRelativeTime(d.time)}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}
