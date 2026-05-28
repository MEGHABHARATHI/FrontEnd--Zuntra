import React from 'react'
import { motion } from 'framer-motion'
import { FaTwitter, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa'
import { fadeUp, viewportConfig } from '../../utils/animations'

const footerLinks = {
  Company: ['About Us', 'Careers', 'Press', 'Blog', 'Legal'],
  Products: ['Credit Cards', 'CRED Pay', 'CRED Cash', 'CRED Coins', 'Travel'],
  Support: ['Help Center', 'Privacy Policy', 'Terms of Service', 'Cookie Policy'],
  Download: ['App Store', 'Play Store', 'Web App'],
}

const socials = [
  { icon: FaTwitter, href: '#', label: 'Twitter' },
  { icon: FaInstagram, href: '#', label: 'Instagram' },
  { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
  { icon: FaYoutube, href: '#', label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-8">
      <div className="container-max section-padding">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 mb-16">
          {/* Brand */}
          <motion.div
            className="col-span-2 md:col-span-3 lg:col-span-1"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
                <span className="text-white font-black text-sm">C</span>
              </div>
              <span className="text-white font-black text-xl font-clash">CRED</span>
            </div>
            <p className="text-cred-muted text-sm leading-relaxed mb-6 max-w-xs">
              Members-only platform for creditworthy Indians. Pay bills, earn rewards, live better.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 glass-card flex items-center justify-center text-cred-muted hover:text-white hover:border-cred-purple/40 transition-all duration-200"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links], colIdx) => (
            <motion.div
              key={category}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              transition={{ delay: colIdx * 0.08 }}
            >
              <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-cred-muted text-sm hover:text-white transition-colors duration-200 hover:translate-x-1 inline-block"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="glow-line mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-cred-muted text-xs">
            © 2024 CRED. All rights reserved. Made with ❤️ for creditworthy India.
          </p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map(item => (
              <a key={item} href="#" className="text-cred-muted text-xs hover:text-white transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
