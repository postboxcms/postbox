/** @type {import('tailwindcss').Config} */
const { frameworkColor, darken, lighten } = require('./resources/js/framework/app/utils/colors.js');

module.exports = {
  content: ['./resources/**/*.{js,jsx,ts,tsx,blade.php}'],
  safelist: [
    { pattern: /col-span-(1|2|3|4|5|6|7|8|9|10|11|12)/, variants: ['sm', 'md', 'lg', 'xl'] },
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        'framework-color': frameworkColor,
        'framework-color-dark': darken(frameworkColor, 10),
        'framework-color-light': lighten(frameworkColor, 40),
        'framework-color-watermark': lighten(frameworkColor, 50),
      },
    },
  },
  plugins: [],
};
