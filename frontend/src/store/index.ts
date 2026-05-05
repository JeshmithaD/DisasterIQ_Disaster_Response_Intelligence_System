import { create } from 'zustand'
import type { User, Alert, Disaster } from '@/types'

// ========== AUTH STORE ==========
interface AuthStore {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  setAuth: (user: User, token: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: localStorage.getItem('auth_token'),
  isAuthenticated: !!localStorage.getItem('auth_token'),
  setAuth: (user, token) => {
    localStorage.setItem('auth_token', token)
    set({ user, token, isAuthenticated: true })
  },
  logout: () => {
    localStorage.removeItem('auth_token')
    set({ user: null, token: null, isAuthenticated: false })
  },
}))

// ========== UI STORE ==========
interface UIStore {
  sidebarOpen: boolean
  sidebarCollapsed: boolean
  commandPaletteOpen: boolean
  notificationDrawerOpen: boolean
  toggleSidebar: () => void
  toggleSidebarCollapse: () => void
  setCommandPalette: (open: boolean) => void
  setNotificationDrawer: (open: boolean) => void
}

export const useUIStore = create<UIStore>((set) => ({
  sidebarOpen: true,
  sidebarCollapsed: false,
  commandPaletteOpen: false,
  notificationDrawerOpen: false,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  toggleSidebarCollapse: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setCommandPalette: (open) => set({ commandPaletteOpen: open }),
  setNotificationDrawer: (open) => set({ notificationDrawerOpen: open }),
}))

// ========== REALTIME STORE ==========
interface RealtimeStore {
  alerts: Alert[]
  liveDisasters: Disaster[]
  connected: boolean
  addAlert: (alert: Alert) => void
  setLiveDisasters: (disasters: Disaster[]) => void
  setConnected: (connected: boolean) => void
  clearAlerts: () => void
}

export const useRealtimeStore = create<RealtimeStore>((set) => ({
  alerts: [],
  liveDisasters: [],
  connected: false,
  addAlert: (alert) => set((s) => ({ alerts: [alert, ...s.alerts].slice(0, 50) })),
  setLiveDisasters: (disasters) => set({ liveDisasters: disasters }),
  setConnected: (connected) => set({ connected }),
  clearAlerts: () => set({ alerts: [] }),
}))
