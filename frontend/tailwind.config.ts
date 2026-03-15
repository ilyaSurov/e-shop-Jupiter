import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
  ],
  theme: {
    extend: {
      colors: {
        jupiter: {
          blue: '#1E3A8A',
          gray: '#4B5563',
          light: '#D1D5DB',
          orange: '#F59E0B',
          brown: '#92400E',
        },
      },
    },
  },
  plugins: [],
} satisfies Config
