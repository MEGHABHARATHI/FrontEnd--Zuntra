import React from 'react'
import { motion } from 'framer-motion'
import { HiShieldCheck, HiLockClosed, HiEye, HiFingerPrint } from 'react-icons/hi'
import { MdSecurity, MdVerifiedUser } from 'react-icons/md'
import SectionTag from '../components/ui/SectionTag'
import { fadeUp, fadeLeft, fadeRight, staggerContainer, viewportConfig } from '../utils/animations'

const securityFeatures = [
  {
    icon: HiLockClosed,
    title: '256-bit Encryption',
    desc: 'Military-grade AES-256 encryption protects every transaction and data point.',
  },
  {
    icon: HiFingerPrint,
    title: 'Biometric Auth',
    desc: 'Face ID and fingerprint authentication ensure only you access your account.',
  },
  {
    icon: HiEye,
    title: 'Zero-Knowledge Architecture',
    desc: 'Your financial data is never stored in plain text. We see nothing we don\'t need to.',
  },
  {
    icon: MdVerifiedUser,
    title: 'RBI Regulated',
    desc: 'Fully compliant with RBI guidelines and PCI DSS standards for payment security.',
  },
]

export default function Security() {
  return (
    <section id="security" className="py-24 lg:py-36 relative overflow-hidden bg-cred-dark">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]" style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)' }} />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cred-border to-transparent" />

        {/* Hex grid pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cpath d='M30 0l26 15v30L30 60 4 45V15z' fill='none' stroke='white' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px',
        }} />
      </div>

      <div className="container-max section-padding relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left - Shield visual */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Outer rings */}
              {[280, 220, 160].map((size, i) => (
                <motion.div
                  key={size}
                  className="absolute rounded-full border border-cyan-500/10"
                  style={{
                    width: size,
                    height: size,
                    top: '50%',
                    left: '50%',
                    marginTop: -size / 2,
                    marginLeft: -size / 2,
                  }}
                  animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
                  transition={{ duration: 20 + i * 8, repeat: Infinity, ease: 'linear' }}
                />
              ))}

              {/* Pulsing glow */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)' }}
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Shield icon */}
              <motion.div
                className="relative z-10 w-36 h-36 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/10 border border-cyan-500/30 flex items-center justify-center"
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                style={{ boxShadow: '0 0 60px rgba(6,182,212,0.3)' }}
              >
                <HiShieldCheck className="text-cyan-400" size={64} />
              </motion.div>

              {/* Floating security badges */}
              {[
                { label: 'SSL Secured', angle: -60, color: '#10B981' },
                { label: 'PCI DSS', angle: 60, color: '#3B82F6' },
                { label: 'RBI Approved', angle: 180, color: '#7C3AED' },
              ].map(({ label, angle, color }, i) => {
                const rad = (angle * Math.PI) / 180
                const r = 140
                const x = Math.cos(rad) * r
                const y = Math.sin(rad) * r

                return (
                  <motion.div
                    key={label}
                    className="absolute glass-card px-3 py-1.5 text-xs font-semibold whitespace-nowrap"
                    style={{
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                      transform: 'translate(-50%, -50%)',
                      color,
                      borderColor: `${color}30`,
                    }}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 + 0.4 }}
                    animate={{ y: [0, -5, 0] }}
                  >
                    ● {label}
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <SectionTag color="blue">Bank-Grade Security</SectionTag>
            <h2 className="text-4xl lg:text-5xl font-black text-white font-clash leading-tight mt-4 mb-6">
              Your money is
              <br />
              <span className="text-cyan-400">100% protected.</span>
            </h2>
            <p className="text-cred-muted leading-relaxed mb-10">
              We take security seriously. Every payment, every transaction, every piece of data is protected with multiple layers of industry-leading security measures.
            </p>

            <div className="space-y-4">
              {securityFeatures.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  className="flex items-start gap-4 glass-card p-4 group"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                  whileHover={{ x: 4 }}
                >
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="text-cyan-400" size={18} />
                  </div>
                  <div>
                    <div className="text-white font-semibold mb-1">{feature.title}</div>
                    <div className="text-cred-muted text-sm">{feature.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
