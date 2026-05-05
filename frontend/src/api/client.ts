import axios from 'axios'
import { API_BASE_URL } from '@/lib/constants'

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

// Request interceptor — attach JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor — handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// ========== AUTH ==========
export const authApi = {
  login: (email: string, password: string) =>
    api.post('/api/v1/auth/login', { email, password }),
  register: (data: { name: string; email: string; password: string; role: string }) =>
    api.post('/api/v1/auth/register', data),
  me: () => api.get('/api/v1/auth/me'),
}

// ========== DISASTERS ==========
export const disasterApi = {
  getAll: (params?: Record<string, string | number>) =>
    api.get('/api/v1/disasters', { params }),
  getById: (id: string) => api.get(`/api/v1/disasters/${id}`),
  create: (data: Record<string, unknown>) => api.post('/api/v1/disasters', data),
  update: (id: string, data: Record<string, unknown>) =>
    api.put(`/api/v1/disasters/${id}`, data),
}

// ========== RESOURCES ==========
export const resourceApi = {
  getAll: (params?: Record<string, string | number>) =>
    api.get('/api/v1/resources', { params }),
  getById: (id: string) => api.get(`/api/v1/resources/${id}`),
  allocate: (data: Record<string, unknown>) =>
    api.post('/api/v1/resources/allocate', data),
}

// ========== ALERTS ==========
export const alertApi = {
  getAll: (params?: Record<string, string | number>) =>
    api.get('/api/v1/alerts', { params }),
  markRead: (id: string) => api.patch(`/api/v1/alerts/${id}/read`),
}

// ========== PREDICTIONS ==========
export const predictionApi = {
  getAll: () => api.get('/api/v1/predictions'),
  getByDisaster: (disasterId: string) =>
    api.get(`/api/v1/predictions/disaster/${disasterId}`),
}

// ========== ANALYTICS ==========
export const analyticsApi = {
  getOverview: () => api.get('/api/v1/analytics/overview'),
  getTrends: (period: string) => api.get(`/api/v1/analytics/trends?period=${period}`),
  getResourceUtilization: () => api.get('/api/v1/analytics/resources'),
}
