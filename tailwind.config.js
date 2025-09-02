/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#243642',     
        secondary: '#387478',    
        accent: '#629584',       
        text: '#E2F1E7'         
      },
    },
  },
  plugins: [],
}