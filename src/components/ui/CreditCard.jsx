import React from 'react'
import { motion } from 'framer-motion'
import { SiVisa, SiMastercard } from 'react-icons/si'
import { BsWifi } from 'react-icons/bs'

const cardThemes = {
  purple: {
    bg: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 40%, #4c1d95 100%)',
    accent: '#A78BFA',
    network: 'visa',
  },
  blue: {
    bg: 'linear-gradient(135deg, #1e3a5f 0%, #1d4ed8 50%, #1e40af 100%)',
    accent: '#60A5FA',
    network: 'mastercard',
  },
  dark: {
    bg: 'linear-gradient(135deg, #111827 0%, #1f2937 50%, #374151 100%)',
    accent: '#F59E0B',
    network: 'visa',
  },
}

export default function CreditCard({ theme = 'purple', number = '4241 •••• •••• 8829', name = 'RAHUL SHARMA', expiry = '12/27', className = '', style = {} }) {
  const t = cardThemes[theme]

  return (
    <div
      className={`credit-card w-72 sm:w-80 select-none ${className}`}
      style={{ background: t.bg, ...style }}
    >
      {/* Top row */}
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-blue-500 flex items-center justify-center">
            <span className="text-white font-black text-xs">C</span>
          </div>
        </div>
        <BsWifi className="text-white/60 rotate-90" size={20} />
      </div>

      {/* Chip */}
      <div className="mb-6 relative z-10">
        <div className="w-12 h-9 rounded-md bg-gradient-to-br from-yellow-300 to-yellow-500 relative overflow-hidden">
          <div className="absolute inset-0 grid grid-cols-3 gap-px p-1">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-yellow-600/30 rounded-sm" />
            ))}
          </div>
        </div>
      </div>

      {/* Card number */}
      <div className="mb-4 relative z-10">
        <p className="text-white font-mono text-lg tracking-widest font-medium">
          {number}
        </p>
      </div>

      {/* Bottom row */}
      <div className="flex justify-between items-end relative z-10">
        <div>
          <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Card Holder</p>
          <p className="text-white font-semibold text-sm tracking-wider">{name}</p>
        </div>
        <div className="text-right">
          <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Expires</p>
          <p className="text-white font-semibold text-sm">{expiry}</p>
        </div>
        <div>
          {t.network === 'visa' ? (
            <SiVisa size={32} className="text-white/80" />
          ) : (
            <SiMastercard size={32} className="text-white/80" />
          )}
        </div>
      </div>

      {/* Shine overlay */}
      <div className="absolute inset-0 rounded-[20px] bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
    </div>
  )
}
