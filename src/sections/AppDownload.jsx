import React from 'react'
import { motion } from 'framer-motion'
import { FaApple, FaGooglePlay } from 'react-icons/fa'
import { HiCheckCircle } from 'react-icons/hi'
import SectionTag from '../components/ui/SectionTag'
import CreditCard from '../components/ui/CreditCard'
import { fadeUp, fadeLeft, fadeRight, staggerContainer, viewportConfig } from '../utils/animations'

const appFeatures = [
  'Pay all credit cards in one place',
  'Earn CRED Coins on every payment',
  'Real-time credit score tracking',
  'Exclusive member-only deals',
  'Instant cashback and rewards',
  'Bank-grade security',
]

export default function AppDownload() {
  return (
    <section id="download" className="py-24 lg:py-36 relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #0A0A0A 0%, #0d0a1a 50%, #0A0A0A 100%)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px]" style={{ background: 'radial-gradient(ellipse, rgba(124,58,237,0.1) 0%, transparent 70%)' }} />
      </div>

      <div className="container-max section-padding relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Phone mockup with cards */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="relative hidden lg:flex justify-center"
          >
            {/* Phone frame */}
            <motion.div
              className="relative"
              animate={{ y: [0, -16, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* Glow behind phone */}
              <div className="absolute inset-0 rounded-[3rem]" style={{ boxShadow: '0 0 80px rgba(124,58,237,0.3)', filter: 'blur(20px)' }} />

              {/* Phone body */}
              <div className="relative w-64 rounded-[3rem] border-2 border-white/10 overflow-hidden" style={{ background: 'linear-gradient(180deg, #1a1a2e 0%, #0f0f1a 100%)', height: 520 }}>
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 rounded-b-2xl z-20" style={{ background: '#0a0a0a' }} />

                {/* Screen content */}
                <div className="p-5 pt-10">
                  {/* Status bar */}
                  <div className="flex justify-between text-xs text-white/40 mb-6">
                    <span>9:41</span>
                    <span>●●●</span>
                  </div>

                  {/* App header */}
                  <div className="flex items-center gap-2 mb-5">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
                      <span className="text-white font-black text-xs">C</span>
                    </div>
                    <span className="text-white font-bold text-sm">CRED</span>
                  </div>

                  {/* Mini card */}
                  <div className="rounded-xl p-4 mb-4 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1e1b4b, #312e81)', minHeight: 110 }}>
                    <div className="text-white/50 text-xs mb-1">HDFC Regalia</div>
                    <div className="text-white font-mono text-sm tracking-widest mb-3">4241 •••• 8829</div>
                    <div className="flex justify-between items-end">
                      <div>
                        <div className="text-white/40 text-xs">Bill Due</div>
                        <div className="text-white font-bold">₹12,480</div>
                      </div>
                      <div className="text-yellow-400 text-xs">Due Apr 5</div>
                    </div>
                  </div>

                  {/* Quick stats */}
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {[
                      { label: 'Coins', value: '2,440 ✦' },
                      { label: 'Score', value: '789 ↑' },
                    ].map(stat => (
                      <div key={stat.label} className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                        <div className="text-white/40 text-xs mb-1">{stat.label}</div>
                        <div className="text-white font-bold text-sm">{stat.value}</div>
                      </div>
                    ))}
                  </div>

                  {/* Pay button */}
                  <div
                    className="w-full py-3 rounded-xl text-white font-bold text-sm text-center"
                    style={{ background: '#7C3AED', boxShadow: '0 4px 15px rgba(124,58,237,0.4)' }}
                  >
                    Pay Now → Earn Coins
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating card behind */}
            <motion.div
              className="absolute -right-8 top-12 opacity-60"
              animate={{ y: [0, 10, 0], rotate: [8, 10, 8] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              <CreditCard theme="blue" className="!w-48 scale-75" />
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <SectionTag color="purple">Download the App</SectionTag>
            <h2 className="text-4xl lg:text-5xl font-black text-white font-clash leading-tight mt-4 mb-6">
              Your financial life,
              <br />
              <span className="text-gradient-purple">beautifully managed.</span>
            </h2>
            <p className="text-cred-muted leading-relaxed mb-8">
              Join 12 million members who pay smarter, earn more, and live better with CRED. Available on iOS and Android.
            </p>

            {/* Feature list */}
            <div className="space-y-3 mb-10">
              {appFeatures.map((feature, i) => (
                <motion.div
                  key={feature}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <HiCheckCircle className="text-purple-400 flex-shrink-0" size={18} />
                  <span className="text-cred-text text-sm">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* Download buttons */}
            <motion.div
              className="flex flex-wrap gap-4"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
            >
              <motion.button
                className="flex items-center gap-3 bg-white text-black font-bold px-6 py-4 rounded-xl hover:bg-gray-100 transition-all"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <FaApple size={22} />
                <div className="text-left">
                  <div className="text-xs text-gray-500 leading-none mb-0.5">Download on the</div>
                  <div className="text-base font-bold leading-none">App Store</div>
                </div>
              </motion.button>

              <motion.button
                className="flex items-center gap-3 bg-white text-black font-bold px-6 py-4 rounded-xl hover:bg-gray-100 transition-all"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <FaGooglePlay size={20} className="text-green-600" />
                <div className="text-left">
                  <div className="text-xs text-gray-500 leading-none mb-0.5">Get it on</div>
                  <div className="text-base font-bold leading-none">Google Play</div>
                </div>
              </motion.button>
            </motion.div>

            {/* QR hint */}
            <motion.p
              className="text-cred-muted text-sm mt-6"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
            >
              Or scan the QR code in the app to download
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
