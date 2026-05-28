import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import { FaStar } from 'react-icons/fa'
import { SiAppstore, SiGoogleplay } from 'react-icons/si'
import SectionTag from '../components/ui/SectionTag'
import { fadeUp, staggerContainer, viewportConfig } from '../utils/animations'
import { useCounter } from '../hooks/useCounter'
import 'swiper/css'
import 'swiper/css/pagination'

const reviews = [
  {
    name: 'Priya Sharma',
    handle: '@priyasharma',
    avatar: 'PS',
    rating: 5,
    text: 'CRED has completely changed how I manage my credit cards. The rewards are incredible and the interface is so smooth. Best fintech app in India!',
    coins: '2,400 coins earned',
  },
  {
    name: 'Arjun Mehta',
    handle: '@arjunm',
    avatar: 'AM',
    rating: 5,
    text: 'Paying credit card bills was a chore. Now it\'s actually fun! The cashback offers are genuinely great and I love seeing my coins pile up.',
    coins: '5,100 coins earned',
  },
  {
    name: 'Sneha Kapoor',
    handle: '@sneha_k',
    avatar: 'SK',
    rating: 5,
    text: 'The credit score tracking feature alone is worth it. I\'ve improved my score by 47 points following CRED\'s suggestions. Amazing product!',
    coins: '1,800 coins earned',
  },
  {
    name: 'Rohit Verma',
    handle: '@rohitv',
    avatar: 'RV',
    rating: 5,
    text: 'Travel rewards from CRED are unbeatable. I got a business class upgrade using my coins. This app literally pays for itself!',
    coins: '12,300 coins earned',
  },
  {
    name: 'Ananya Patel',
    handle: '@ananyap',
    avatar: 'AP',
    rating: 5,
    text: 'Super secure, super easy. I manage 4 credit cards through CRED and it\'s seamless. The customer support is also top-notch.',
    coins: '3,700 coins earned',
  },
  {
    name: 'Vikram Singh',
    handle: '@vikrams',
    avatar: 'VS',
    rating: 5,
    text: 'The exclusive deals on CRED are insane. Got 40% off at my favorite restaurant and ₹500 cashback on my last payment. Absolutely love it.',
    coins: '8,900 coins earned',
  },
]

const avatarColors = ['#7C3AED', '#3B82F6', '#EC4899', '#10B981', '#F59E0B', '#EF4444']

function StatCounter({ end, suffix = '', label, icon: Icon }) {
  const { count, startCounter } = useCounter(end, 2000)

  return (
    <motion.div
      className="text-center"
      onViewportEnter={startCounter}
    >
      <div className="flex items-center justify-center gap-1 mb-2">
        {Icon && <Icon className="text-cred-muted" size={20} />}
        <span className="text-4xl font-black text-white font-clash">{count.toLocaleString()}{suffix}</span>
      </div>
      <div className="text-cred-muted text-sm">{label}</div>
    </motion.div>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 lg:py-36 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cred-border to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cred-border to-transparent" />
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
            <SectionTag color="green">Member Reviews</SectionTag>
          </motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl font-black text-white font-clash leading-tight mb-6">
            12 million members
            <br />
            <span className="text-gradient-purple">can't be wrong.</span>
          </motion.h2>
        </motion.div>

        {/* App store ratings */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <motion.div variants={fadeUp} className="glass-card p-6 text-center">
            <SiAppstore className="text-blue-400 mx-auto mb-3" size={32} />
            <div className="text-3xl font-black text-white font-clash">4.8</div>
            <div className="flex justify-center gap-0.5 my-2">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="text-yellow-400" size={12} />
              ))}
            </div>
            <div className="text-cred-muted text-xs">App Store</div>
          </motion.div>

          <motion.div variants={fadeUp} className="glass-card p-6 text-center">
            <SiGoogleplay className="text-green-400 mx-auto mb-3" size={32} />
            <div className="text-3xl font-black text-white font-clash">4.7</div>
            <div className="flex justify-center gap-0.5 my-2">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className={i < 4 ? 'text-yellow-400' : 'text-yellow-400/50'} size={12} />
              ))}
            </div>
            <div className="text-cred-muted text-xs">Play Store</div>
          </motion.div>

          <StatCounter end={12} suffix="M+" label="Active Members" />
          <StatCounter end={2000} suffix="Cr+" label="Bills Paid Monthly" />
        </motion.div>

        {/* Testimonials slider */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {reviews.map((review, i) => (
              <SwiperSlide key={review.name}>
                <div className="glass-card p-6 h-full">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, j) => (
                      <FaStar key={j} className="text-yellow-400" size={14} />
                    ))}
                  </div>

                  {/* Review text */}
                  <p className="text-cred-text text-sm leading-relaxed mb-6">
                    "{review.text}"
                  </p>

                  {/* Coins badge */}
                  <div className="text-xs text-yellow-400 bg-yellow-500/10 border border-yellow-500/20 rounded-full px-3 py-1 inline-block mb-4">
                    ✦ {review.coins}
                  </div>

                  {/* Reviewer */}
                  <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white"
                      style={{ background: avatarColors[i % avatarColors.length] }}
                    >
                      {review.avatar}
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">{review.name}</div>
                      <div className="text-cred-muted text-xs">{review.handle}</div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  )
}
