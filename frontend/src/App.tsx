import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AnimatePresence } from 'framer-motion'
import Layout from '@/components/layout/Layout'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import { useRealtimeStore } from '@/store'
import { API_BASE_URL } from '@/lib/constants'
import './index.css'

// Lazy-loaded pages
const LandingPage = lazy(() => import('@/pages/LandingPage'))
const LoginPage = lazy(() => import('@/pages/LoginPage'))
const RegisterPage = lazy(() => import('@/pages/RegisterPage'))
const DashboardPage = lazy(() => import('@/pages/DashboardPage'))
const DisastersPage = lazy(() => import('@/pages/DisastersPage'))
const MapPage = lazy(() => import('@/pages/MapPage'))
const ResourcesPage = lazy(() => import('@/pages/ResourcesPage'))
const AnalyticsPage = lazy(() => import('@/pages/AnalyticsPage'))
const PredictionsPage = lazy(() => import('@/pages/PredictionsPage'))
const AlertsPage = lazy(() => import('@/pages/AlertsPage'))

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
})

function PageLoader() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="space-y-4 text-center">
        <div className="w-10 h-10 border-2 border-[#DC2626] border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm text-gray-500">Loading module...</p>
      </div>
    </div>
  )
}

export default function App() {
  const { setConnected, addAlert } = useRealtimeStore()

  useEffect(() => {
    // Generate WS URL from API_BASE_URL (http -> ws, https -> wss)
    const wsUrl = API_BASE_URL.replace(/^http/, 'ws') + '/ws/alerts'
    const ws = new WebSocket(wsUrl)
    
    ws.onerror = (e) => console.error('WS Error:', e)
    ws.onopen = () => setConnected(true)
    ws.onclose = () => setConnected(false)
    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data)
        if (data && data.event) {
          addAlert(data)
        }
      } catch (e) {
        console.error('WebSocket receive error:', e)
      }
    }

    return () => {
      ws.close()
    }
  }, [setConnected, addAlert])

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AnimatePresence mode="wait">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Public routes */}
              <Route path="/landing" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* Protected dashboard routes */}
              <Route element={<ProtectedRoute />}>
                <Route element={<Layout />}>
                  <Route path="/" element={<DashboardPage />} />
                  <Route path="/disasters" element={<DisastersPage />} />
                  <Route path="/map" element={<MapPage />} />
                  <Route path="/resources" element={<ResourcesPage />} />
                  <Route path="/analytics" element={<AnalyticsPage />} />
                  <Route path="/predictions" element={<PredictionsPage />} />
                  <Route path="/alerts" element={<AlertsPage />} />
                </Route>
              </Route>

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/landing" replace />} />
            </Routes>
          </Suspense>
        </AnimatePresence>
      </BrowserRouter>
    </QueryClientProvider>
  )
}
