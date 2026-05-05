// ========== USER ==========
export type UserRole = 'admin' | 'responder' | 'ngo' | 'citizen' | 'analyst'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
  created_at: string
}

export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
}

// ========== DISASTERS ==========
export type DisasterType = 'earthquake' | 'flood' | 'fire' | 'hurricane' | 'tornado' | 'tsunami' | 'volcanic' | 'other'
export type SeverityLevel = 'low' | 'medium' | 'high' | 'critical'
export type DisasterStatus = 'active' | 'monitoring' | 'resolved' | 'escalated'

export interface Disaster {
  id: string
  type: DisasterType
  severity: SeverityLevel
  latitude: number
  longitude: number
  location_name: string
  description: string
  status: DisasterStatus
  affected_population: number
  casualties: number
  created_at: string
  updated_at: string
}

// ========== RESOURCES ==========
export type ResourceType = 'ambulance' | 'shelter' | 'medical' | 'food' | 'water' | 'fuel' | 'volunteer'
export type ResourceStatus = 'available' | 'deployed' | 'in_transit' | 'depleted'

export interface Resource {
  id: string
  resource_type: ResourceType
  name: string
  quantity: number
  location: string
  latitude: number
  longitude: number
  status: ResourceStatus
  assigned_disaster_id?: string
  updated_at: string
}

// ========== ALERTS ==========
export type AlertLevel = 'info' | 'warning' | 'danger' | 'critical'

export interface Alert {
  id: string
  disaster_id: string
  alert_level: AlertLevel
  title: string
  message: string
  is_read: boolean
  created_at: string
}

// ========== PREDICTIONS ==========
export interface Prediction {
  id: string
  disaster_id: string
  risk_score: number
  predicted_severity: SeverityLevel
  predicted_damage: number
  recommendation: string
  confidence: number
  model_version: string
  created_at: string
}

// ========== ANALYTICS ==========
export interface KPIMetric {
  label: string
  value: number
  change: number
  changeType: 'increase' | 'decrease'
  icon: string
  color: string
}

export interface ChartDataPoint {
  name: string
  value: number
  [key: string]: string | number
}

// ========== API ==========
export interface ApiResponse<T> {
  data: T
  message: string
  success: boolean
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  per_page: number
  total_pages: number
}
