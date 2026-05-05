import { motion } from 'framer-motion'

// ========== STAT CARD ==========
interface StatCardProps {
  title: string
  value: string | number
  icon: React.ReactNode
  trend?: { value: string; positive: boolean }
  accentColor?: string
}

export function StatCard({ title, value, icon, trend, accentColor = '#DC2626' }: StatCardProps) {
  return (
    <motion.div
      className="glass-card glass-card-hover p-5 relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="absolute top-0 left-0 w-full h-1 rounded-t-2xl" style={{ background: `linear-gradient(90deg, ${accentColor}, ${accentColor}88)` }} />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-[var(--color-text-secondary)] font-medium">{title}</p>
          <motion.p
            className="text-3xl font-bold text-[var(--color-text-primary)] mt-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {value}
          </motion.p>
          {trend && (
            <p className={`text-xs mt-2 font-medium ${trend.positive ? 'text-gray-500' : 'text-[#DC2626]'}`}>
              {trend.positive ? '↑' : '↓'} {trend.value} vs last hour
            </p>
          )}
        </div>
        <div
          className="p-3 rounded-xl"
          style={{ background: `${accentColor}12`, color: accentColor }}
        >
          {icon}
        </div>
      </div>
    </motion.div>
  )
}

// ========== SKELETON ==========
export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`skeleton ${className}`} />
}

// ========== EMPTY STATE ==========
interface EmptyStateProps {
  icon: React.ReactNode
  title: string
  description: string
}

export function EmptyState({ icon, title, description }: EmptyStateProps) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center py-16 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="w-16 h-16 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center text-[#DC2626] mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">{title}</h3>
      <p className="text-sm text-[var(--color-text-muted)] mt-1 max-w-sm">{description}</p>
    </motion.div>
  )
}

// ========== BADGE ==========
interface BadgeProps {
  children: React.ReactNode
  variant?: 'danger' | 'warning' | 'success' | 'info' | 'default'
  pulse?: boolean
}

const badgeStyles = {
  danger: 'bg-red-50 text-[#DC2626] border-red-200',
  warning: 'bg-red-50 text-[#B91C1C] border-[#B91C1C]/30',
  success: 'bg-gray-100 text-gray-700 border-gray-300',
  info: 'bg-gray-800 text-white border-gray-700',
  default: 'bg-gray-50 text-gray-600 border-gray-200',
}

export function Badge({ children, variant = 'default', pulse }: BadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${badgeStyles[variant]}`}>
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
            variant === 'danger' ? 'bg-red-500' : variant === 'warning' ? 'bg-red-400' : 'bg-gray-400'
          }`} />
          <span className={`relative inline-flex rounded-full h-2 w-2 ${
            variant === 'danger' ? 'bg-red-600' : variant === 'warning' ? 'bg-[#B91C1C]' : 'bg-gray-500'
          }`} />
        </span>
      )}
      {children}
    </span>
  )
}

// ========== PAGE HEADER ==========
interface PageHeaderProps {
  title: string
  subtitle: string
  action?: React.ReactNode
}

export function PageHeader({ title, subtitle, action }: PageHeaderProps) {
  return (
    <motion.div
      className="flex items-center justify-between mb-8"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div>
        <h2 className="text-2xl font-bold text-[var(--color-text-primary)]">{title}</h2>
        <p className="text-sm text-[var(--color-text-secondary)] mt-0.5">{subtitle}</p>
      </div>
      {action}
    </motion.div>
  )
}
