/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 🔹 CURELEX OFFICIAL LOGO PALETTE
        primary: '#1D4ED8',    // Deep Royal Blue
        secondary: '#0EA5E9',  // Light Sky Blue
        accent: '#EF4444',     // Coral Red
        bgLight: '#F8FAFC',    // Light Background
        dark: '#0F172A',       // Dark Text/Backgrounds
        
        // Aliases to keep old code working smoothly
        healthBlue: '#1D4ED8', 
        healthTeal: '#0EA5E9', 
        darkBlue: '#0F172A',
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        '3d': '0 10px 30px -5px rgba(29, 78, 216, 0.3)', // Shadow matched to Primary Blue
        'button-3d': '0 4px 0 #1E40AF', // Darker blue for button bottom depth
        'button-3d-hover': '0 2px 0 #1E40AF',
      }
    },
  },
  plugins: [],
}