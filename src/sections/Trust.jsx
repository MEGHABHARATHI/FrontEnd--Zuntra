import React from 'react'
import { motion } from 'framer-motion'
import { HiCheckCircle } from 'react-icons/hi'
import SectionTag from '../components/ui/SectionTag'
import { fadeUp, fadeLeft, fadeRight, staggerContainer, viewportConfig } from '../utils/animations'

const trustPoints = [
  { text: 'Exclusive invite-only membership for top credit scores' },
  { text: 'Zero fee credit card bill payments' },
  { text: 'Earn CRED Coins on every rupee paid' },
  { text: 'Access to curated premium offers and deals' },
]

const memberBenefits = [
  { number: '01', title: 'Apply', desc: 'Check your eligibility instantly' },
  { number: '02', title: 'Pay', desc: 'Pay all credit card bills in one place' },
  { number: '03', title: 'Earn', desc: 'Collect CRED coins on every payment' },
  { number: '04', title: 'Reward', desc: 'Redeem coins for premium benefits' },
]

export default function Trust() {
  return (
    <section id="trust" className="py-24 lg:py-36 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px]" style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)' }} />
      </div>

      <div className="container-max section-padding relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <motion.div variants={fadeUp} className="mb-4">
            <SectionTag color="purple">Exclusive Club</SectionTag>
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl font-black text-white font-clash leading-tight mb-6">
            Not everyone gets in.
            <br />
            <span className="text-gradient-purple">You did.</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-cred-muted text-lg max-w-xl mx-auto">
            CRED is built for India's most financially responsible individuals. Your credit score got you here. Now unlock what you deserve.
          </motion.p>
        </motion.div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left - Visual */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="relative"
          >
            <div className="relative">
              {/* Main card */}
              <div className="glass-card p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64" style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)' }} />

                {/* Score display */}
                <div className="relative z-10">
                  <p className="text-cred-muted text-sm mb-2 uppercase tracking-widest">Your Credit Score</p>
                  <div className="flex items-end gap-3 mb-6">
                    <span className="text-7xl font-black text-white font-clash">789</span>
                    <span className="text-green-400 font-bold text-lg mb-2">Excellent</span>
                  </div>

                  {/* Score bar */}
                  <div className="h-3 bg-white/5 rounded-full overflow-hidden mb-2">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: 'linear-gradient(90deg, #4ade80, #22c55e)' }}
                      initial={{ width: 0 }}
                      whileInView={{ width: '79%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-cred-muted mt-1">
                    <span>300</span>
                    <span>900</span>
                  </div>

                  <div className="glow-line my-6" />

                  {/* Benefits */}
                  <div className="space-y-3">
                    {trustPoints.map((point, i) => (
                      <motion.div
                        key={i}
                        className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 + 0.4 }}
                      >
                        <HiCheckCircle className="text-purple-400 mt-0.5 flex-shrink-0" size={18} />
                        <span className="text-cred-text text-sm">{point.text}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                className="absolute -bottom-4 -right-4 glass-card px-4 py-3"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                animate={{ y: [0, -8, 0] }}
              >
                <div className="text-xs text-cred-muted">Membership</div>
                <div className="text-yellow-400 font-bold text-sm">✦ ELITE MEMBER</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <h3 className="text-3xl lg:text-4xl font-black text-white font-clash mb-6">
              A club that rewards{' '}
              <span className="text-gradient-purple">financial discipline</span>
            </h3>
            <p className="text-cred-muted leading-relaxed mb-8">
              Every payment you make on CRED earns you CRED Coins. Redeem them for exclusive rewards — from travel deals to luxury experiences. The more you pay, the more you earn.
            </p>

            {/* How it works */}
            <div className="grid grid-cols-2 gap-4">
              {memberBenefits.map((item, i) => (
                <motion.div
                  key={item.number}
                  className="glass-card p-4 relative overflow-hidden group cursor-default"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.02, borderColor: 'rgba(124,58,237,0.3)' }}
                >
                  <div className="text-xs text-cred-purple font-bold mb-2 font-mono">{item.number}</div>
                  <div className="text-white font-bold mb-1">{item.title}</div>
                  <div className="text-cred-muted text-xs">{item.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
