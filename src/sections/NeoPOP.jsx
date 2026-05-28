import React, { useState } from 'react'
import { motion } from 'framer-motion'
import SectionTag from '../components/ui/SectionTag'
import { fadeUp, staggerContainer, viewportConfig } from '../utils/animations'

const coins = [
  { amount: '100', reward: 'Coffee at Third Wave', color: '#F59E0B' },
  { amount: '250', reward: '₹50 Amazon Pay credit', color: '#7C3AED' },
  { amount: '500', reward: 'Zomato Gold 1 Month', color: '#EF4444' },
  { amount: '1000', reward: 'Lounge Access', color: '#3B82F6' },
  { amount: '2500', reward: 'Flight Upgrade', color: '#10B981' },
  { amount: '5000', reward: 'Hotel Stay', color: '#F59E0B' },
]

const neopopCards = [
  {
    title: 'Pay Instantly',
    subtitle: 'Zero wait, zero fee',
    bg: '#7C3AED',
    shadow: 'rgba(50, 0, 140, 0.9)',
    text: 'white',
  },
  {
    title: 'Earn Daily',
    subtitle: 'CRED Coins on every ₹',
    bg: '#F59E0B',
    shadow: 'rgba(120, 53, 15, 0.9)',
    text: 'black',
  },
  {
    title: 'Score Better',
    subtitle: 'Track & improve',
    bg: '#111827',
    shadow: 'rgba(0,0,0, 0.9)',
    border: '1px solid rgba(124,58,237,0.4)',
    text: 'white',
  },
]

function NeoPopCard({ card, index }) {
  const [pressed, setPressed] = useState(false)

  return (
    <motion.div
      className="relative cursor-pointer select-none"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      animate={pressed ? { x: 4, y: 4 } : { x: 0, y: 0 }}
    >
      <div
        className="p-8 rounded-2xl relative transition-all duration-150 z-10"
        style={{
          background: card.bg,
          border: card.border,
          boxShadow: pressed ? 'none' : `6px 6px 0px 0px ${card.shadow}`,
          transform: pressed ? 'translate(6px, 6px)' : 'translate(0, 0)',
          transition: 'box-shadow 0.1s, transform 0.1s',
          color: card.text,
        }}
      >
        <div className="text-2xl font-black font-clash mb-1">{card.title}</div>
        <div className="text-sm opacity-70">{card.subtitle}</div>

        <div className="mt-8 flex justify-end">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl"
            style={{ background: 'rgba(255,255,255,0.15)' }}
          >
            →
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function NeoPOP() {
  return (
    <section id="neopop" className="py-24 lg:py-36 relative overflow-hidden">
      {/* Dotted background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}
      />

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
            <SectionTag color="gold">NeoPOP Design</SectionTag>
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl font-black text-white font-clash leading-tight mb-6">
            Buttons that feel
            <br />
            <span className="text-gradient-gold">satisfyingly real.</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-cred-muted text-lg max-w-xl mx-auto">
            CRED's NeoPOP design system makes every interaction tactile, bold, and uniquely satisfying. Try clicking.
          </motion.p>
        </motion.div>

        {/* NeoPOP Cards */}
        <div className="grid sm:grid-cols-3 gap-6 mb-20">
          {neopopCards.map((card, i) => (
            <NeoPopCard key={card.title} card={card} index={i} />
          ))}
        </div>

        {/* Coins section */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mb-8"
        >
          <h3 className="text-2xl font-black text-white font-clash mb-2">Redeem CRED Coins</h3>
          <p className="text-cred-muted text-sm mb-8">Your coins unlock exclusive rewards. Start paying to earn.</p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {coins.map((coin, i) => (
            <motion.div
              key={coin.amount}
              className="glass-card p-4 text-center relative group cursor-pointer"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -6, scale: 1.03 }}
            >
              {/* Coin icon */}
              <div
                className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center font-black text-black text-sm"
                style={{ background: `linear-gradient(135deg, ${coin.color}, ${coin.color}99)` }}
              >
                ✦
              </div>
              <div className="text-white font-black text-xl font-clash mb-1">{coin.amount}</div>
              <div className="text-cred-muted text-xs leading-tight">{coin.reward}</div>
            </motion.div>
          ))}
        </div>

        {/* Big button demo */}
        <motion.div
          className="flex flex-wrap justify-center gap-6 mt-16"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <motion.button className="neopop-btn text-base py-4 px-10" whileTap={{ scale: 0.98 }}>
            Pay Bill Now
          </motion.button>
          <motion.button className="neopop-btn-gold text-base py-4 px-10" whileTap={{ scale: 0.98 }}>
            Redeem Coins
          </motion.button>
          <motion.button className="neopop-btn-outline text-base py-4 px-10" whileTap={{ scale: 0.98 }}>
            Learn More
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
