import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        noturno: { DEFAULT: '#343B60', escuro: '#262B49', claro: '#4A5280' },
        lavanda: { DEFAULT: '#B8B9DB', forte: '#8E86C8', claro: '#E4E3F3', bg: '#F1EFF9' },
        salvia: { DEFAULT: '#9BB7A7', claro: '#DCE8E1', bg: '#EDF4F0' },
        sereno: { DEFAULT: '#537D70', escuro: '#3F6457', claro: '#6E988A' },
        creme: { DEFAULT: '#FAF6EF', escuro: '#F2EBDF' },
        alerta: { DEFAULT: '#D9574F', claro: '#FBE7E4', escuro: '#B23F38' },
        ambar: { DEFAULT: '#F0B04A', claro: '#FDF1DC' },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-nunito)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        suave: '0 10px 30px -14px rgba(52,59,96,.28)',
        cartao: '0 2px 10px -2px rgba(52,59,96,.10), 0 1px 2px rgba(52,59,96,.06)',
        livro: '0 24px 44px -18px rgba(38,43,73,.55), 0 4px 10px rgba(38,43,73,.12)',
      },
      keyframes: {
        entra: { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'none' } },
        brilho: { '0%': { transform: 'translateX(-120%)' }, '60%,100%': { transform: 'translateX(220%)' } },
        pulso: { '0%,70%,100%': { transform: 'scale(1)' }, '80%': { transform: 'scale(1.035)' }, '90%': { transform: 'scale(.99)' } },
        flutua: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        cintila: { '0%,100%': { opacity: '.35', transform: 'scale(.85)' }, '50%': { opacity: '1', transform: 'scale(1)' } },
        gira: { to: { transform: 'rotate(360deg)' } },
        pop: { '0%': { transform: 'scale(.4)' }, '60%': { transform: 'scale(1.18)' }, '100%': { transform: 'scale(1)' } },
      },
      animation: {
        entra: 'entra .55s cubic-bezier(.2,.7,.2,1) both',
        brilho: 'brilho 3.2s ease-in-out infinite',
        pulso: 'pulso 3s ease-in-out infinite',
        flutua: 'flutua 5s ease-in-out infinite',
        cintila: 'cintila 2.6s ease-in-out infinite',
        gira: 'gira 18s linear infinite',
        pop: 'pop .32s cubic-bezier(.2,.9,.3,1.2) both',
        'gira-lento': 'gira 40s linear infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
