/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#0A0F1E',
          surface: '#111827',
          card: '#1A2236',
          border: '#1E2D45',
          hover: '#1F3050',
        },
        accent: {
          blue: '#3B82F6',
          'blue-light': '#60A5FA',
          'blue-dark': '#1D4ED8',
          green: '#10B981',
          'green-light': '#34D399',
          red: '#EF4444',
          amber: '#F59E0B',
          purple: '#8B5CF6',
        },
      },
      backgroundImage: {
        'bank-gradient': 'linear-gradient(135deg, #1D4ED8 0%, #3B82F6 100%)',
        'green-gradient': 'linear-gradient(135deg, #065F46 0%, #10B981 100%)',
        'purple-gradient': 'linear-gradient(135deg, #4C1D95 0%, #8B5CF6 100%)',
        'card-gradient': 'linear-gradient(135deg, #1A2236 0%, #1E2D45 100%)',
      },
      boxShadow: {
        'dark-card': '0 4px 24px rgba(0,0,0,0.4)',
        'dark-glow': '0 0 20px rgba(59,130,246,0.15)',
        'green-glow': '0 0 20px rgba(16,185,129,0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-in': 'slideIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-10px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}