import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, Shield, ArrowLeft } from 'lucide-react'
import { APP_CONFIG } from '@/lib/constants'
import { authApi } from '@/api/client'
import { useAuthStore } from '@/store'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { setAuth } = useAuthStore()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const loginRes = await authApi.login(email, password)
      const token = loginRes.data.access_token
      // Fetch user profile with new token
      localStorage.setItem('auth_token', token)
      const meRes = await authApi.me()
      setAuth(meRes.data, token)
      navigate('/')
    } catch (err: any) {
      const msg = err?.response?.data?.detail || 'Login failed. Check your credentials.'
      setError(typeof msg === 'string' ? msg : JSON.stringify(msg))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left — Red hero panel */}
      <motion.div
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <img src="/images/rescue-operation.png" alt="Disaster rescue" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#DC2626]/90 to-[#B91C1C]/80" />
        <div className="relative z-10 flex flex-col justify-center px-16 text-white">
          <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Shield className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-xl font-bold">{APP_CONFIG.name}</h2>
                <p className="text-sm text-white/70">{APP_CONFIG.tagline}</p>
              </div>
            </div>
            <h1 className="text-4xl font-bold leading-tight mb-4">
              Real-time disaster<br />intelligence platform
            </h1>
            <p className="text-lg text-white/80 max-w-md">
              Coordinating emergency response, predicting risks, and saving lives with AI-powered disaster management.
            </p>
            <div className="flex gap-6 mt-8">
              <div className="text-center">
                <p className="text-3xl font-bold">12K+</p>
                <p className="text-sm text-white/60">People rescued</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold">47</p>
                <p className="text-sm text-white/60">Active teams</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold">99.9%</p>
                <p className="text-sm text-white/60">Uptime</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Right — Login form */}
      <motion.div
        className="flex-1 flex items-center justify-center bg-white px-8"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="w-full max-w-md">
          <Link to="/landing" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-[#DC2626] mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to home
          </Link>

          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-[#DC2626] flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-xl font-bold text-[#111827]">{APP_CONFIG.name}</h2>
          </div>

          <h2 className="text-3xl font-bold text-[#111827] mb-2">Welcome back</h2>
          <p className="text-gray-500 mb-8">Sign in to {APP_CONFIG.name} Command Center</p>

          {error && (
            <motion.div
              className="mb-4 p-3 rounded-xl bg-red-50 text-[#DC2626] text-sm font-medium border border-red-200"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1.5 block">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@disasteriq.com"
                  required
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-[#111827] placeholder-gray-400 outline-none focus:border-[#DC2626] focus:ring-2 focus:ring-[#DC2626]/20 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1.5 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full pl-11 pr-12 py-3 rounded-xl border border-gray-200 bg-gray-50 text-[#111827] placeholder-gray-400 outline-none focus:border-[#DC2626] focus:ring-2 focus:ring-[#DC2626]/20 transition-all"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember + Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 accent-[#DC2626]" />
                <span className="text-sm text-gray-600">Remember me</span>
              </label>
              <a href="#" className="text-sm text-[#DC2626] hover:text-[#B91C1C] font-medium">Forgot password?</a>
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 text-base font-bold text-white bg-[#DC2626] rounded-xl hover:bg-[#B91C1C] transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{ scale: loading ? 1 : 1.01 }}
              whileTap={{ scale: loading ? 1 : 0.99 }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : 'Sign In'}
            </motion.button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-[#DC2626] hover:text-[#B91C1C] font-medium">Create account</Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
