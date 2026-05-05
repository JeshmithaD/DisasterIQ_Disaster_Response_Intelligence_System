export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export const APP_CONFIG = {
  name: 'DisasterIQ',
  tagline: 'Disaster Response Intelligence',
  version: '1.0.0',
} as const

export const MAP_CONFIG = {
  defaultCenter: [20.5937, 78.9629] as [number, number], // India center
  defaultZoom: 5,
  tileUrl: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
  tileAttribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
} as const

export const SEVERITY_CONFIG = {
  critical: { color: '#DC2626', bg: 'rgba(220,38,38,0.1)', label: 'Critical', priority: 4 },
  high: { color: '#B91C1C', bg: 'rgba(185,28,28,0.1)', label: 'High', priority: 3 },
  medium: { color: '#4B5563', bg: 'rgba(75,85,99,0.1)', label: 'Medium', priority: 2 },
  low: { color: '#9CA3AF', bg: 'rgba(156,163,175,0.1)', label: 'Low', priority: 1 },
} as const

export const DISASTER_TYPES = [
  { value: 'earthquake', label: 'Earthquake', icon: '🌍' },
  { value: 'flood', label: 'Flood', icon: '🌊' },
  { value: 'fire', label: 'Fire', icon: '🔥' },
  { value: 'hurricane', label: 'Hurricane', icon: '🌀' },
  { value: 'tornado', label: 'Tornado', icon: '🌪️' },
  { value: 'tsunami', label: 'Tsunami', icon: '🌊' },
  { value: 'volcanic', label: 'Volcanic', icon: '🌋' },
  { value: 'other', label: 'Other', icon: '⚠️' },
] as const

export const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: 'LayoutDashboard' },
  { path: '/disasters', label: 'Live Monitoring', icon: 'AlertTriangle' },
  { path: '/map', label: 'Disaster Map', icon: 'Map' },
  { path: '/resources', label: 'Resources', icon: 'Package' },
  { path: '/analytics', label: 'Analytics', icon: 'BarChart3' },
  { path: '/predictions', label: 'AI Insights', icon: 'Brain' },
  { path: '/alerts', label: 'Alerts', icon: 'Bell' },
] as const
