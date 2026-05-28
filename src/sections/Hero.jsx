import React, { useEffect, useRef } from 'react'
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { FaApple, FaGooglePlay } from 'react-icons/fa'
import { HiArrowRight } from 'react-icons/hi'
import CreditCard from '../components/ui/CreditCard'
import { fadeUp, staggerContainer, viewportConfig } from '../utils/animations'

const stats = [
  { value: '12M+', label: 'Members' },
  { value: '₹2000Cr+', label: 'Bills Paid Monthly' },
  { value: '4.8★', label: 'App Store Rating' },
  { value: '100Cr+', label: 'CRED Coins Rewarded' },
]

export default function Hero() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 })
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 })

  const card1X = useTransform(smoothX, [-300, 300], [-15, 15])
  const card1Y = useTransform(smoothY, [-300, 300], [-10, 10])
  const card2X = useTransform(smoothX, [-300, 300], [10, -10])
  const card2Y = useTransform(smoothY, [-300, 300], [-8, 8])

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left - rect.width / 2)
    mouseY.set(e.clientY - rect.top - rect.height / 2)
  }

  return (
    <section
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-glow-purple opacity-60" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-glow-blue opacity-30" />
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px]" style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)' }} />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: '80px 80px'
          }}
        />

        {/* Glow orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full glow-pulse"
          style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)' }}
        />
      </div>

      <div className="container-max section-padding w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[calc(100vh-80px)]">
          {/* Left Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="py-16"
          >
            {/* Tag */}
            <motion.div variants={fadeUp} className="mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-yellow-400 bg-yellow-500/10 border border-yellow-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
                Trusted by 12M+ members
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1 variants={fadeUp} className="text-5xl sm:text-6xl xl:text-7xl font-black leading-[1.05] tracking-tight mb-6 font-clash">
              <span className="text-white">Pay bills.</span>
              <br />
              <span className="text-white">Earn </span>
              <span className="text-gradient-gold">rewards.</span>
              <br />
              <span className="text-gradient-purple">Live better.</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p variants={fadeUp} className="text-cred-muted text-lg leading-relaxed mb-8 max-w-md">
              CRED is a members-only club for India's most creditworthy individuals. Pay credit card bills and unlock exclusive benefits.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mb-10">
              <motion.button
                className="flex items-center gap-3 bg-white text-black font-bold px-6 py-3.5 rounded-xl hover:bg-gray-100 transition-colors"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <FaApple size={20} />
                <div className="text-left">
                  <div className="text-xs text-gray-500 leading-none mb-0.5">Download on the</div>
                  <div className="text-sm font-bold leading-none">App Store</div>
                </div>
              </motion.button>

              <motion.button
                className="flex items-center gap-3 bg-white text-black font-bold px-6 py-3.5 rounded-xl hover:bg-gray-100 transition-colors"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <FaGooglePlay size={18} className="text-green-600" />
                <div className="text-left">
                  <div className="text-xs text-gray-500 leading-none mb-0.5">Get it on</div>
                  <div className="text-sm font-bold leading-none">Google Play</div>
                </div>
              </motion.button>
            </motion.div>

            {/* Learn more link */}
            <motion.a
              variants={fadeUp}
              href="#features"
              className="inline-flex items-center gap-2 text-cred-purple-light font-medium hover:gap-3 transition-all"
            >
              Explore features <HiArrowRight />
            </motion.a>

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 pt-12 border-t border-white/5"
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-black text-white font-clash mb-1">{stat.value}</div>
                  <div className="text-cred-muted text-xs">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - Floating Cards */}
          <div className="relative hidden lg:flex items-center justify-center h-[600px]">
            {/* Background glow */}
            <div className="absolute inset-0 bg-glow-purple opacity-50 rounded-full" />

            {/* Main card */}
            <motion.div
              style={{ x: card1X, y: card1Y }}
              className="absolute z-20 float-medium"
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: -8 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <CreditCard theme="purple" />
            </motion.div>

            {/* Secondary card */}
            <motion.div
              style={{ x: card2X, y: card2Y }}
              className="absolute top-1/2 right-0 z-10 float-slow float-delay-2"
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 12 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <CreditCard theme="blue" />
            </motion.div>

            {/* Third card */}
            <motion.div
              className="absolute bottom-16 left-4 z-30 float-slow float-delay-1"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 0.85, rotate: -3 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <CreditCard theme="dark" />
            </motion.div>

            {/* Floating badges */}
            <motion.div
              className="absolute top-16 right-8 z-40 glass-card px-3 py-2 float-slow float-delay-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <div className="text-xs text-cred-muted">Cashback earned</div>
              <div className="text-green-400 font-bold text-sm">+₹ 1,240</div>
            </motion.div>

            <motion.div
              className="absolute bottom-32 right-0 z-40 glass-card px-3 py-2 float-medium float-delay-1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              <div className="text-xs text-cred-muted">Credit Score</div>
              <div className="text-purple-400 font-bold text-sm">789 ✦ Excellent</div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cred-black to-transparent pointer-events-none" />
    </section>
  )
}
