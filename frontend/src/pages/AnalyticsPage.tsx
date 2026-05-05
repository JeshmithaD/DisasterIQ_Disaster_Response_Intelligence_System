import { motion } from 'framer-motion'
import { PageHeader, StatCard } from '@/components/shared'
import { TrendingUp, Clock, BarChart3, Globe } from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell,
  BarChart, Bar,
} from 'recharts'

const areaData = [
  { name: 'Jan', earthquakes: 4, fires: 2, floods: 3 },
  { name: 'Feb', earthquakes: 6, fires: 3, floods: 5 },
  { name: 'Mar', earthquakes: 8, fires: 5, floods: 7 },
  { name: 'Apr', earthquakes: 5, fires: 8, floods: 4 },
  { name: 'May', earthquakes: 12, fires: 6, floods: 9 },
  { name: 'Jun', earthquakes: 18, fires: 4, floods: 11 },
]

const lineData = [
  { name: 'Week 1', response: 28, resolution: 65 },
  { name: 'Week 2', response: 24, resolution: 72 },
  { name: 'Week 3', response: 20, resolution: 78 },
  { name: 'Week 4', response: 18, resolution: 85 },
]

const pieData = [
  { name: 'Medical', value: 35 },
  { name: 'Shelter', value: 25 },
  { name: 'Food', value: 20 },
  { name: 'Transport', value: 15 },
  { name: 'Other', value: 5 },
]
const PIE_COLORS = ['#DC2626', '#B91C1C', '#991B1B', '#7F1D1D', '#FCA5A5']

const barData = [
  { name: 'Critical', value: 8 },
  { name: 'High', value: 15 },
  { name: 'Medium', value: 12 },
  { name: 'Low', value: 6 },
]
const BAR_COLORS = ['#DC2626', '#B91C1C', '#991B1B', '#7F1D1D']

const analyticsStats = [
  { title: 'Total Incidents', value: '48', icon: <TrendingUp className="w-5 h-5" />, trend: { value: '12%', positive: true }, color: '#DC2626' },
  { title: 'Avg Response', value: '14', icon: <Clock className="w-5 h-5" />, trend: { value: '18%', positive: false }, color: '#B91C1C' },
  { title: 'Resolution Rate', value: '85', icon: <BarChart3 className="w-5 h-5" />, trend: { value: '8%', positive: true }, color: '#4B5563' },
  { title: 'Active Zones', value: '7', icon: <Globe className="w-5 h-5" />, trend: { value: '15%', positive: false }, color: '#111827' },
]

export default function AnalyticsPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageHeader title="Analytics" subtitle="Disaster response metrics and intelligence insights" />

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {analyticsStats.map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <StatCard {...stat} accentColor={stat.color} />
          </motion.div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Disaster Trends */}
        <motion.div
          className="glass-card p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-4">Disaster Trends</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={areaData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} />
              <YAxis stroke="#9CA3AF" fontSize={12} />
              <RechartsTooltip contentStyle={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: '12px', color: '#111827' }} />
              <Area type="monotone" dataKey="earthquakes" stackId="1" stroke="#DC2626" fill="#DC2626" fillOpacity={0.2} />
              <Area type="monotone" dataKey="fires" stackId="1" stroke="#991B1B" fill="#991B1B" fillOpacity={0.15} />
              <Area type="monotone" dataKey="floods" stackId="1" stroke="#4B5563" fill="#4B5563" fillOpacity={0.1} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex gap-6 mt-3 justify-center">
            <span className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)]"><span className="w-3 h-3 rounded-full bg-[#DC2626]" /> earthquakes</span>
            <span className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)]"><span className="w-3 h-3 rounded-full bg-[#991B1B]" /> fires</span>
            <span className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)]"><span className="w-3 h-3 rounded-full bg-[#4B5563]" /> floods</span>
          </div>
        </motion.div>

        {/* Response Efficiency */}
        <motion.div
          className="glass-card p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-4">Response Efficiency</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} />
              <YAxis stroke="#9CA3AF" fontSize={12} />
              <RechartsTooltip contentStyle={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: '12px', color: '#111827' }} />
              <Line type="monotone" dataKey="response" stroke="#DC2626" strokeWidth={2} dot={{ fill: '#DC2626', r: 4 }} name="Avg Response (min)" />
              <Line type="monotone" dataKey="resolution" stroke="#4B5563" strokeWidth={2} dot={{ fill: '#4B5563', r: 4 }} name="Resolution %" />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex gap-6 mt-3 justify-center">
            <span className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)]"><span className="w-3 h-3 rounded-full bg-[#DC2626]" /> Avg Response (min)</span>
            <span className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)]"><span className="w-3 h-3 rounded-full bg-[#4B5563]" /> Resolution %</span>
          </div>
        </motion.div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Resource Distribution */}
        <motion.div
          className="glass-card p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-4">Resource Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={70} outerRadius={110} paddingAngle={3} dataKey="value">
                {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
              </Pie>
              <RechartsTooltip contentStyle={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: '12px', color: '#111827' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-4 mt-3 justify-center">
            {pieData.map((entry, i) => (
              <span key={entry.name} className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)]">
                <span className="w-3 h-3 rounded-full" style={{ background: PIE_COLORS[i] }} /> {entry.name}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Severity Breakdown */}
        <motion.div
          className="glass-card p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-4">Severity Breakdown</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={barData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis type="number" stroke="#9CA3AF" fontSize={12} />
              <YAxis type="category" dataKey="name" stroke="#9CA3AF" fontSize={12} width={60} />
              <RechartsTooltip contentStyle={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: '12px', color: '#111827' }} />
              <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                {barData.map((_, i) => <Cell key={i} fill={BAR_COLORS[i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </motion.div>
  )
}
