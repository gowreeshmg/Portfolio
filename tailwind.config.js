/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['Space Grotesk', 'Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        studio: {
          bg: '#fafbfc',
          surface: '#ffffff',
          border: '#e5e7eb',
          ink: '#0f172a',
          muted: '#64748b',
        },
        accent: {
          blue: '#2563eb',
          indigo: '#4f46e5',
          emerald: '#059669',
        },
      },
      boxShadow: {
        island:
          '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -4px rgba(15, 23, 42, 0.06), 0 20px 48px -12px rgba(15, 23, 42, 0.04)',
        'island-hover':
          '0 4px 6px rgba(15, 23, 42, 0.04), 0 16px 36px -6px rgba(15, 23, 42, 0.1), 0 32px 64px -16px rgba(37, 99, 235, 0.08)',
        'island-dark':
          '0 1px 2px rgba(0, 0, 0, 0.3), 0 16px 36px -8px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
};
