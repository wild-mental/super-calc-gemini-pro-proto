/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1E40AF', // Deep Blue
          foreground: '#FFFFFF',
        },
        success: {
          DEFAULT: '#16A34A', // Green
          foreground: '#FFFFFF',
        },
        warning: {
          DEFAULT: '#EAB308', // Yellow
          foreground: '#000000',
        },
        destructive: {
          DEFAULT: '#DC2626', // Red
          foreground: '#FFFFFF',
        },
        muted: {
          DEFAULT: '#F3F4F6', // Gray
          foreground: '#6B7280',
        },
        background: '#FFFFFF',
        foreground: '#111827',
      },
      fontFamily: {
        sans: ['Pretendard', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
