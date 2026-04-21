/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,svelte,js,ts}'],
  theme: {
    extend: {
      colors: {
        parchment: {
          light: '#f7ead0',
          DEFAULT: '#f1e3c4',
          deep:  '#e6d3a8',
          shadow:'#c9b583'
        },
        ink: {
          DEFAULT: '#2a1a0c',
          soft:    '#4a3420',
          muted:   '#6b5438'
        },
        gold: {
          DEFAULT: '#b0883a',
          bright:  '#d9b061',
          dim:     '#8a6a2d'
        },
        ember: {
          DEFAULT: '#a33a1d',
          bright:  '#c95a30'
        },
        alliance: '#2b5a8a',
        horde:    '#7a1818',
        seal:     '#5a1a1a'
      },
      fontFamily: {
        display: ['Cinzel', 'Trajan Pro', 'Palatino Linotype', 'serif'],
        body:    ['"EB Garamond"', '"IM Fell English"', 'Garamond', 'serif'],
        fell:    ['"IM Fell English"', 'Garamond', 'serif'],
        gothic:  ['UnifrakturMaguntia', 'Cinzel', 'serif'],
        mono:    ['"IM Fell English"', 'Courier New', 'monospace']
      },
      boxShadow: {
        card: 'inset 0 0 0 1px rgba(176,136,58,0.15), 0 2px 10px rgba(42,26,12,0.12)',
        'card-hover': 'inset 0 0 0 1px rgba(176,136,58,0.25), 0 6px 18px rgba(42,26,12,0.22)'
      },
      backgroundImage: {
        'parchment-radial':
          "radial-gradient(ellipse at 20% 10%, rgba(176,136,58,0.08) 0%, transparent 55%), radial-gradient(ellipse at 80% 85%, rgba(163,58,29,0.07) 0%, transparent 60%), linear-gradient(180deg, #f1e3c4 0%, #e6d3a8 100%)"
      },
      animation: {
        'ink-bloom': 'inkBloom 0.7s ease both'
      },
      keyframes: {
        inkBloom: {
          '0%':   { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      }
    }
  },
  plugins: []
};
