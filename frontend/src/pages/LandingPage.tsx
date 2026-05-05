import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Shield, MapPin, Brain, BarChart3, Bell, Users,
  ArrowRight, CheckCircle, Zap, ChevronRight,
  Globe, Clock, Phone, Star
} from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
}

const features = [
  { icon: <MapPin className="w-6 h-6" />, title: 'Real-Time Disaster Map', desc: 'Track active disasters on an interactive map with severity-coded zones and live GPS coordinates.' },
  { icon: <Brain className="w-6 h-6" />, title: 'AI Risk Predictions', desc: 'ML-powered risk scoring predicts disaster escalation and recommends optimal resource deployment.' },
  { icon: <BarChart3 className="w-6 h-6" />, title: 'Analytics Dashboard', desc: 'Visualize response efficiency, resource utilization, and disaster trends with real-time charts.' },
  { icon: <Bell className="w-6 h-6" />, title: 'Instant Alerts', desc: 'Push notifications and WebSocket alerts for critical events delivered in under 2 seconds.' },
  { icon: <Users className="w-6 h-6" />, title: 'Team Coordination', desc: 'Manage response teams, assign zones, and track deployment status across all active incidents.' },
  { icon: <Zap className="w-6 h-6" />, title: 'Streaming Pipeline', desc: 'Apache Kafka event stream processes thousands of disaster signals per second in real-time.' },
]

const stats = [
  { value: '12K+', label: 'People Rescued' },
  { value: '99.9%', label: 'System Uptime' },
  { value: '<2s', label: 'Alert Latency' },
  { value: '47', label: 'Active Teams' },
]

const testimonials = [
  { name: 'Dr. Priya Sharma', role: 'NDRF Director', quote: 'DisasterIQ transformed our response coordination. We reduced deployment time by 40% in the first month.', rating: 5 },
  { name: 'Rajesh Kumar', role: 'Kerala State Emergency', quote: 'The AI predictions during the monsoon season helped us evacuate thousands before the floods hit.', rating: 5 },
  { name: 'Anita Desai', role: 'Red Cross India', quote: 'Finally a platform that gives us real-time visibility across all active disaster zones simultaneously.', rating: 5 },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-[#111827] overflow-hidden">

      {/* ========== NAVBAR ========== */}
      <motion.nav
        className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#DC2626] flex items-center justify-center shadow-md">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-[#111827]">Disaster<span className="text-[#DC2626]">IQ</span></span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-gray-600 hover:text-[#DC2626] transition-colors">Features</a>
            <a href="#stats" className="text-sm font-medium text-gray-600 hover:text-[#DC2626] transition-colors">Impact</a>
            <a href="#testimonials" className="text-sm font-medium text-gray-600 hover:text-[#DC2626] transition-colors">Testimonials</a>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="px-5 py-2 text-sm font-semibold text-[#DC2626] border-2 border-[#DC2626] rounded-full hover:bg-red-50 transition-all"
            >
              Log In
            </Link>
            <Link
              to="/register"
              className="px-5 py-2 text-sm font-semibold text-white bg-[#DC2626] rounded-full hover:bg-[#B91C1C] transition-all shadow-md hover:shadow-lg"
            >
              Get Started
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* ========== HERO ========== */}
      <section className="relative pt-32 pb-20 px-6">
        {/* Decorative circles */}
        <div className="absolute top-20 right-0 w-96 h-96 rounded-full bg-red-50 -z-10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-red-50 -z-10 blur-3xl" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 text-[#DC2626] text-sm font-semibold mb-6 border border-red-100">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DC2626] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DC2626]" />
              </span>
              Live Emergency Platform
            </span>
            <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight text-[#111827] mb-6">
              Disaster Response<br />
              <span className="text-[#DC2626]">Intelligence</span> System
            </h1>
            <p className="text-lg text-gray-600 max-w-xl mb-8 leading-relaxed">
              AI-powered platform for coordinating emergency response, predicting disaster risks, and saving lives — all in real-time.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-bold text-white bg-[#DC2626] rounded-full hover:bg-[#B91C1C] transition-all shadow-lg hover:shadow-xl hover:shadow-red-200"
              >
                Start Free <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-bold text-[#DC2626] border-2 border-[#DC2626] rounded-full hover:bg-red-50 transition-all"
              >
                See Features
              </a>
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-[#DC2626]" /> Free 14-day trial</span>
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-[#DC2626]" /> No credit card</span>
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-[#DC2626]" /> SOC-2 compliant</span>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100">
              <img src="/images/emergency-ops.png" alt="Command Center" className="w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
            {/* Floating stat cards */}
            <motion.div
              className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-xl border border-gray-100"
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            >
              <p className="text-2xl font-bold text-[#DC2626]">12</p>
              <p className="text-xs text-gray-500 font-medium">Active Incidents</p>
            </motion.div>
            <motion.div
              className="absolute -top-4 -right-4 bg-white rounded-xl p-4 shadow-xl border border-gray-100"
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
            >
              <p className="text-2xl font-bold text-[#DC2626]">284K</p>
              <p className="text-xs text-gray-500 font-medium">People Protected</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ========== SCROLLING TICKER ========== */}
      <section className="bg-[#DC2626] py-4 overflow-hidden">
        <motion.div
          className="flex gap-12 whitespace-nowrap"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
        >
          {[...Array(2)].map((_, j) => (
            <div key={j} className="flex gap-12 items-center">
              {['Real-Time Tracking', 'AI Predictions', 'Emergency Alerts', 'Resource Optimization', 'Live Monitoring', 'Team Coordination', 'Kafka Streaming', 'Disaster Analytics'].map((text, i) => (
                <span key={i} className="flex items-center gap-3 text-white/90 text-sm font-semibold">
                  <Star className="w-3.5 h-3.5 text-white/60" /> {text}
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </section>

      {/* ========== FEATURES ========== */}
      <section id="features" className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-red-50 text-[#DC2626] text-sm font-semibold mb-4 border border-red-100">
              Platform Features
            </span>
            <h2 className="text-4xl font-extrabold text-[#111827] mb-4">
              Everything you need,<br /><span className="text-[#DC2626]">nothing you don't</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From real-time maps to AI predictions, every tool designed for rapid disaster response.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                className="bg-white rounded-2xl p-7 border border-gray-100 hover:border-red-200 hover:shadow-xl hover:shadow-red-50 transition-all duration-300 group cursor-pointer"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
              >
                <div className="w-12 h-12 rounded-xl bg-red-50 text-[#DC2626] flex items-center justify-center mb-5 group-hover:bg-[#DC2626] group-hover:text-white transition-all">
                  {f.icon}
                </div>
                <h3 className="text-lg font-bold text-[#111827] mb-2">{f.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== STATS ========== */}
      <section id="stats" className="py-20 px-6 bg-[#DC2626]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
          >
            <h2 className="text-3xl font-extrabold text-white mb-3">Impact at Scale</h2>
            <p className="text-white/80">Real numbers from real disaster response operations</p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                className="text-center"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
              >
                <p className="text-5xl font-extrabold text-white mb-2">{s.value}</p>
                <p className="text-white/70 text-sm font-medium">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== HOW IT WORKS ========== */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-red-50 text-[#DC2626] text-sm font-semibold mb-4 border border-red-100">
              How It Works
            </span>
            <h2 className="text-4xl font-extrabold text-[#111827]">
              Three steps to <span className="text-[#DC2626]">save lives</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Detect', desc: 'AI continuously monitors seismic, weather, and sensor data to detect disaster events in real-time.', icon: <Globe className="w-6 h-6" /> },
              { step: '02', title: 'Analyze', desc: 'ML models predict severity, estimate affected population, and recommend optimal response strategies.', icon: <Brain className="w-6 h-6" /> },
              { step: '03', title: 'Respond', desc: 'Coordinate teams, deploy resources, and send alerts to all stakeholders within seconds.', icon: <Phone className="w-6 h-6" /> },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                className="relative bg-white rounded-2xl p-8 border border-gray-100 text-center group hover:border-red-200 hover:shadow-xl transition-all"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
              >
                <span className="text-6xl font-extrabold text-red-50 group-hover:text-red-100 transition-colors absolute top-4 right-6">
                  {item.step}
                </span>
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-red-50 text-[#DC2626] flex items-center justify-center mx-auto mb-5 group-hover:bg-[#DC2626] group-hover:text-white transition-all">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-[#111827] mb-3">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== DISASTER GALLERY ========== */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-3xl font-extrabold text-center text-[#111827] mb-10"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
          >
            Monitoring <span className="text-[#DC2626]">Every Threat</span>
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { img: '/images/flood-disaster.png', label: 'Flood Response' },
              { img: '/images/earthquake-disaster.png', label: 'Earthquake Relief' },
              { img: '/images/wildfire-disaster.png', label: 'Wildfire Control' },
              { img: '/images/hurricane-disaster.png', label: 'Hurricane Tracking' },
              { img: '/images/rescue-operation.png', label: 'Rescue Operations' },
              { img: '/images/emergency-ops.png', label: 'Command Center' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="relative rounded-2xl overflow-hidden group cursor-pointer"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
              >
                <img src={item.img} alt={item.label} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#DC2626]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white font-bold text-sm">{item.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== TESTIMONIALS ========== */}
      <section id="testimonials" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-red-50 text-[#DC2626] text-sm font-semibold mb-4 border border-red-100">
              Testimonials
            </span>
            <h2 className="text-4xl font-extrabold text-[#111827]">
              Trusted by <span className="text-[#DC2626]">emergency responders</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                className="bg-white rounded-2xl p-7 border border-gray-100 hover:border-red-200 hover:shadow-xl transition-all"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => <Star key={j} className="w-4 h-4 text-[#DC2626] fill-[#DC2626]" />)}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-5 italic">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#DC2626] flex items-center justify-center text-white font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#111827]">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="py-20 px-6 bg-[#DC2626]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
          >
            <h2 className="text-4xl font-extrabold text-white mb-4">
              Ready to transform disaster response?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of emergency responders using DisasterIQ to save lives. Start your free trial today.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-bold text-[#DC2626] bg-white rounded-full hover:bg-gray-100 transition-all shadow-lg"
              >
                Create Free Account <ChevronRight className="w-5 h-5" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-bold text-white border-2 border-white rounded-full hover:bg-white/10 transition-all"
              >
                Sign In
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="bg-[#111827] py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#DC2626] flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold">DisasterIQ</span>
          </div>
          <div className="flex gap-8 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
            <a href="#" className="hover:text-white transition-colors">API Docs</a>
          </div>
          <p className="text-sm text-gray-500">© 2026 DisasterIQ. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
