import { Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useUIStore } from '@/store'
import Sidebar from './Sidebar'
import Header from './Header'

export default function Layout() {
  const { sidebarCollapsed } = useUIStore()

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      <Sidebar />

      <motion.div
        className="flex flex-col min-h-screen"
        animate={{
          marginLeft: sidebarCollapsed ? 72 : 280,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <Header />

        <main className="flex-1 p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          >
            <Outlet />
          </motion.div>
        </main>
      </motion.div>
    </div>
  )
}
