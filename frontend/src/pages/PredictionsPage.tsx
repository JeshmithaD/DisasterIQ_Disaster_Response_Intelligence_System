import { motion } from 'framer-motion'
import { PageHeader, Badge } from '@/components/shared'
import { Brain, TrendingUp, AlertTriangle, MapPin } from 'lucide-react'

const predictions = [
  { id: 1, disaster: 'Earthquake', region: 'Gujarat, India', riskScore: 87, severity: 'critical', recommendation: 'Evacuate low-lying areas immediately. Deploy medical teams.', confidence: 92 },
  { id: 2, disaster: 'Flood', region: 'Assam, India', riskScore: 72, severity: 'high', recommendation: 'Pre-position rescue boats. Alert local authorities.', confidence: 88 },
  { id: 3, disaster: 'Cyclone', region: 'Odisha, India', riskScore: 65, severity: 'high', recommendation: 'Issue coastal warnings. Prepare evacuation shelters.', confidence: 85 },
  { id: 4, disaster: 'Wildfire', region: 'Uttarakhand, India', riskScore: 45, severity: 'medium', recommendation: 'Monitor wind patterns. Deploy fire-watch teams.', confidence: 78 },
  { id: 5, disaster: 'Landslide', region: 'Himachal, India', riskScore: 38, severity: 'medium', recommendation: 'Issue travel advisories. Monitor soil saturation levels.', confidence: 75 },
]

const severityMap: Record<string, 'danger' | 'warning' | 'info'> = {
  critical: 'danger', high: 'warning', medium: 'info',
}

function getRiskColor(score: number) {
  if (score >= 75) return '#DC2626' // Red
  if (score >= 50) return '#B91C1C' // Darker red
  return '#4B5563' // Gray
}

export default function PredictionsPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageHeader title="AI Insights" subtitle="Machine learning-powered risk predictions and forecasting" />

      {/* Hero */}
      <motion.div
        className="relative rounded-2xl overflow-hidden mb-6 h-40"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <img src="/images/wildfire-disaster.png" alt="Wildfire" className="w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay flex items-center px-8">
          <div className="text-white">
            <h3 className="text-xl font-bold flex items-center gap-2"><Brain className="w-6 h-6" /> AI Risk Engine v2.0</h3>
            <p className="text-white/80 text-sm">5 active predictions with 85%+ confidence</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {predictions.map((p, i) => (
          <motion.div
            key={p.id}
            className="glass-card glass-card-hover p-5 relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <div className="absolute top-0 left-0 w-full h-1" style={{ background: getRiskColor(p.riskScore) }} />
            <div className="flex justify-between items-start mb-3">
              <div>
                <h4 className="font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" style={{ color: getRiskColor(p.riskScore) }} />
                  {p.disaster}
                </h4>
                <p className="text-sm text-[var(--color-text-muted)] flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3" /> {p.region}
                </p>
              </div>
              <Badge variant={severityMap[p.severity]}>{p.severity}</Badge>
            </div>

            {/* Risk Score Bar */}
            <div className="mb-3">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[var(--color-text-secondary)] font-medium">Risk Score</span>
                <span className="font-bold" style={{ color: getRiskColor(p.riskScore) }}>{p.riskScore}/100</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: getRiskColor(p.riskScore) }}
                  initial={{ width: 0 }}
                  animate={{ width: `${p.riskScore}%` }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                />
              </div>
            </div>

            <p className="text-sm text-[var(--color-text-secondary)] mb-2">{p.recommendation}</p>
            <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
              <TrendingUp className="w-3 h-3" /> Confidence: {p.confidence}%
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
