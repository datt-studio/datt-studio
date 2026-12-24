/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // The single dark tone used across the site, including opacity variants.
        black: '#0A0C0F',
      },
      fontFamily: {
        // Inter with a fallback to system sans-serif looks closest to the screenshot
        'inter': ['Inter', 'system-ui', 'sans-serif'],
      },
      transitionProperty: {
        'font': 'font-size, line-height, letter-spacing', // Smooth font resizing
      }
    },
  },
  plugins: [],
}
