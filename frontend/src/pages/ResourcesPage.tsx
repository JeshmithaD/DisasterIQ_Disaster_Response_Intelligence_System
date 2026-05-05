import { motion } from 'framer-motion'
import { PageHeader } from '@/components/shared'
import { Package, Truck, Building, Droplets, Fuel, Users } from 'lucide-react'

const resources = [
  { type: 'Ambulances', icon: <Truck className="w-5 h-5" />, total: 120, deployed: 89, color: '#DC2626' },
  { type: 'Shelters', icon: <Building className="w-5 h-5" />, total: 45, deployed: 38, color: '#B91C1C' },
  { type: 'Medical Kits', icon: <Package className="w-5 h-5" />, total: 2500, deployed: 1800, color: '#991B1B' },
  { type: 'Water Supply', icon: <Droplets className="w-5 h-5" />, total: 10000, deployed: 7500, color: '#7F1D1D' },
  { type: 'Fuel Reserve', icon: <Fuel className="w-5 h-5" />, total: 5000, deployed: 3200, color: '#4B5563' },
  { type: 'Volunteers', icon: <Users className="w-5 h-5" />, total: 800, deployed: 650, color: '#111827' },
]

export default function ResourcesPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageHeader title="Resources" subtitle="Resource allocation and deployment tracking" />

      {/* Hero image */}
      <motion.div
        className="relative rounded-2xl overflow-hidden mb-6 h-40"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <img src="/images/flood-disaster.png" alt="Flood disaster" className="w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay flex items-center px-8">
          <div className="text-white">
            <h3 className="text-xl font-bold">Resource Management</h3>
            <p className="text-white/80 text-sm">Tracking deployment to 6 active zones</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {resources.map((r, i) => {
          const pct = Math.round((r.deployed / r.total) * 100)
          return (
            <motion.div
              key={r.type}
              className="glass-card glass-card-hover p-5 relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="absolute top-0 left-0 w-full h-1" style={{ background: r.color }} />
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl" style={{ background: `${r.color}12`, color: r.color }}>
                  {r.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--color-text-primary)]">{r.type}</h4>
                  <p className="text-xs text-[var(--color-text-muted)]">{r.deployed.toLocaleString()} / {r.total.toLocaleString()} deployed</p>
                </div>
              </div>
              <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: r.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                />
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-xs text-[var(--color-text-muted)]">Utilization</span>
                <span className="text-xs font-bold" style={{ color: r.color }}>{pct}%</span>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
