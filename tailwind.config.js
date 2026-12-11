/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app.vue',
    './error.vue',
    './components/**/*.vue',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './composables/**/*.ts',
  ],
  theme: {
    extend: {
      colors: {
        // To‘q neytral fon va bitta urg‘u rangi (iliq sariq).
        ink: {
          950: '#0b0c0e',
          900: '#111216',
          800: '#16181c',
          700: '#1e2026',
          600: '#2a2d34',
          500: '#3a3e47',
        },
        fg: '#f4f4f5',
        muted: '#b6b8bf',
        accent: {
          DEFAULT: '#ffc233',
          hover: '#ffd466',
          ink: '#15120a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Inter Fallback', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
      },
      maxWidth: {
        content: '72rem',
        prose: '42rem',
      },
    },
  },
  plugins: [],
}
