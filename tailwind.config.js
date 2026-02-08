/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        vedricTeal: '#00a6a6',
        vedricGreen: '#76ce24',
      },
      backgroundImage: {
        'vedric-gradient': 'linear-gradient(90deg, #00a6a6 0%, #76ce24 100%)',
      },
    },
  },
  plugins: [],
}
