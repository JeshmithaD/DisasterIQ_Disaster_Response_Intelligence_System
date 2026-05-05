import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'
import { PageHeader, Badge } from '@/components/shared'
import { MAP_CONFIG } from '@/lib/constants'
import { getDisasterIcon, getSeverityColor } from '@/lib/utils'
import 'leaflet/dist/leaflet.css'
import { disasterApi } from '@/api/client'

const SEVERITY_RADIUS: Record<string, number> = { critical: 25, high: 20, medium: 15, low: 10 }

export default function MapPage() {
  const [disasters, setDisasters] = useState<any[]>([])

  useEffect(() => {
    disasterApi.getAll({ limit: 100 })
      .then(res => setDisasters(res.data))
      .catch(console.error)
  }, [])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageHeader
        title="Disaster Map"
        subtitle="Real-time geospatial disaster intelligence"
        action={<Badge variant="danger" pulse>● Live Tracking</Badge>}
      />

      {/* Map */}
      <div className="rounded-2xl overflow-hidden border border-[var(--color-border-default)] shadow-md" style={{ height: '65vh' }}>
        <MapContainer
          center={MAP_CONFIG.defaultCenter}
          zoom={MAP_CONFIG.defaultZoom}
          style={{ height: '100%', width: '100%' }}
          zoomControl={true}
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>'
          />
          {disasters.map((d) => (
            <CircleMarker
              key={d.id}
              center={[d.latitude, d.longitude]}
              radius={SEVERITY_RADIUS[d.severity] || 15}
              pathOptions={{
                color: getSeverityColor(d.severity),
                fillColor: getSeverityColor(d.severity),
                fillOpacity: 0.35,
                weight: 2,
              }}
            >
              <Popup>
                <div className="text-sm p-1">
                  <p className="font-bold flex items-center gap-1">{getDisasterIcon(d.type)} {d.location_name}</p>
                  <p className="text-gray-600 capitalize">{d.type} — {d.severity}</p>
                  <p className="text-gray-500 text-xs mt-1">{d.description}</p>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>

      {/* Severity Legend */}
      <motion.div
        className="flex items-center gap-6 mt-4 glass-card p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <span className="text-sm font-semibold text-[var(--color-text-secondary)]">Severity:</span>
        {['Critical', 'High', 'Medium', 'Low'].map((level) => (
          <span key={level} className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ background: getSeverityColor(level.toLowerCase()) }}
            />
            <span className="text-sm text-[var(--color-text-secondary)]">{level}</span>
          </span>
        ))}
      </motion.div>
    </motion.div>
  )
}
