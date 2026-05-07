/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Pro-H2O brand palette — earth/water/trust
        ink:       '#0B1623',
        deep:      '#0F2A44',
        water:     '#1E5F8B',
        wash:      '#3FA4CC',
        sand:      '#E8DCC4',
        clay:      '#B85C2C',
        bone:      '#F7F4ED',
        leaf:      '#3F6E3A',
      },
      fontFamily: {
        display: ['"Crimson Pro"', 'Georgia', 'serif'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
