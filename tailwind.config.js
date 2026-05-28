/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'satoshi': ['Satoshi', 'sans-serif'],
        'clash': ['Clash Display', 'sans-serif'],
        'poppins': ['Poppins', 'sans-serif'],
      },
      colors: {
        'cred': {
          'black': '#0A0A0A',
          'dark': '#111111',
          'card': '#161616',
          'border': '#2A2A2A',
          'purple': '#7C3AED',
          'purple-light': '#A78BFA',
          'blue': '#2563EB',
          'blue-light': '#60A5FA',
          'gold': '#F59E0B',
          'gold-light': '#FCD34D',
          'text': '#E5E7EB',
          'muted': '#6B7280',
        }
      },
      backgroundImage: {
        'glow-purple': 'radial-gradient(ellipse at center, rgba(124, 58, 237, 0.15) 0%, transparent 70%)',
        'glow-blue': 'radial-gradient(ellipse at center, rgba(37, 99, 235, 0.15) 0%, transparent 70%)',
        'card-gradient': 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        'hero-gradient': 'radial-gradient(ellipse 80% 80% at 50% -20%, rgba(124, 58, 237, 0.3) 0%, rgba(10, 10, 10, 0) 100%)',
      },
      boxShadow: {
        'neopop': '4px 4px 0px 0px rgba(124, 58, 237, 0.8)',
        'neopop-gold': '4px 4px 0px 0px rgba(245, 158, 11, 0.8)',
        'neopop-blue': '4px 4px 0px 0px rgba(37, 99, 235, 0.8)',
        'glow-purple': '0 0 30px rgba(124, 58, 237, 0.4)',
        'glow-gold': '0 0 30px rgba(245, 158, 11, 0.3)',
        'card-shadow': '0 25px 50px rgba(0,0,0,0.5)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delay': 'float 6s ease-in-out 2s infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'counter': 'counter 2s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(124, 58, 237, 0.4)' },
          '50%': { boxShadow: '0 0 40px rgba(124, 58, 237, 0.8)' },
        }
      }
    },
  },
  plugins: [],
}
