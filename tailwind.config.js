/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
      extend: {
        fontFamily: {
          sans: ['Inter', 'system-ui', 'Avenir', 'Helvetica', 'Arial', 'sans-serif'],
        },
        colors: {
          primary: {
            DEFAULT: '#2563eb',
            light: '#3b82f6',
            dark: '#1e40af',
          },
          accent: '#f59e42',
        },
      },
  },
  plugins: [],
};
