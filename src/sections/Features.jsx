import React from 'react'
import { motion } from 'framer-motion'
import {
  HiCreditCard, HiGift, HiCurrencyRupee, HiShieldCheck,
  HiChartBar, HiSparkles
} from 'react-icons/hi'
import { MdPayments } from 'react-icons/md'
import SectionTag from '../components/ui/SectionTag'
import { fadeUp, staggerContainer, viewportConfig } from '../utils/animations'

const features = [
  {
    icon: HiCreditCard,
    title: 'Bill Payments',
    desc: 'Pay all your credit card bills across any bank in one tap. Zero fees, maximum rewards.',
    color: 'purple',
    accent: '#7C3AED',
    glow: 'rgba(124,58,237,0.2)',
  },
  {
    icon: HiGift,
    title: 'Cashback & Offers',
    desc: 'Unlock exclusive cashback deals curated for CRED members. Save big on every transaction.',
    color: 'gold',
    accent: '#F59E0B',
    glow: 'rgba(245,158,11,0.2)',
  },
  {
    icon: HiSparkles,
    title: 'CRED Coins',
    desc: 'Earn coins on every rupee paid. Redeem for premium rewards, travel, and luxury experiences.',
    color: 'blue',
    accent: '#3B82F6',
    glow: 'rgba(59,130,246,0.2)',
  },
  {
    icon: MdPayments,
    title: 'CRED Pay',
    desc: 'Make UPI payments and earn rewards. The smartest way to pay anyone, anywhere.',
    color: 'green',
    accent: '#10B981',
    glow: 'rgba(16,185,129,0.2)',
  },
  {
    icon: HiChartBar,
    title: 'Credit Score',
    desc: 'Track your credit score in real-time. Get personalized tips to improve your financial health.',
    color: 'pink',
    accent: '#EC4899',
    glow: 'rgba(236,72,153,0.2)',
  },
  {
    icon: HiShieldCheck,
    title: 'Bank-Grade Security',
    desc: '256-bit encryption, biometric auth, and zero-knowledge architecture. Your data is yours.',
    color: 'cyan',
    accent: '#06B6D4',
    glow: 'rgba(6,182,212,0.2)',
  },
]

const colorMap = {
  purple: { text: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
  gold: { text: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20' },
  blue: { text: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
  green: { text: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
  pink: { text: 'text-pink-400', bg: 'bg-pink-500/10', border: 'border-pink-500/20' },
  cyan: { text: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20' },
}

function FeatureCard({ feature, index }) {
  const colors = colorMap[feature.color]

  return (
    <motion.div
      className="glass-card p-6 relative overflow-hidden group cursor-default"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{
        y: -8,
        transition: { duration: 0.3, ease: 'easeOut' }
      }}
    >
      {/* Hover glow */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-[20px]"
        style={{ background: `radial-gradient(circle at 30% 30%, ${feature.glow} 0%, transparent 60%)` }}
      />

      {/* Border glow on hover */}
      <div className="absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ boxShadow: `inset 0 0 0 1px ${feature.accent}40` }} />

      {/* Icon */}
      <div className={`w-12 h-12 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center mb-4 relative z-10`}>
        <feature.icon className={colors.text} size={22} />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <h3 className="text-white font-bold text-lg mb-2 font-clash">{feature.title}</h3>
        <p className="text-cred-muted text-sm leading-relaxed">{feature.desc}</p>
      </div>

      {/* Arrow */}
      <motion.div
        className={`absolute bottom-5 right-5 ${colors.text} opacity-0 group-hover:opacity-100 transition-opacity`}
      >
        →
      </motion.div>
    </motion.div>
  )
}

export default function Features() {
  return (
    <section id="features" className="py-24 lg:py-36 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]" style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.04) 0%, transparent 70%)' }} />
      </div>

      <div className="container-max section-padding relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <motion.div variants={fadeUp} className="mb-4">
            <SectionTag color="blue">Everything you need</SectionTag>
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl font-black text-white font-clash leading-tight mb-6">
            One app.{' '}
            <span className="text-gradient-purple">Infinite rewards.</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-cred-muted text-lg max-w-xl mx-auto">
            Everything you need to manage your credit, pay your bills, and earn rewards — all in one beautifully designed app.
          </motion.p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <motion.button
            className="neopop-btn"
            whileTap={{ scale: 0.97 }}
          >
            Explore all features
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
