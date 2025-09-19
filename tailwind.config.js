/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(220 30% 98%)',
        'accent': 'hsl(160 100% 40%)',
        'primary': 'hsl(210 100% 50%)',
        'surface': 'hsl(220 30% 90%)',
        'text-primary': 'hsl(220 25% 20%)',
        'text-secondary': 'hsl(220 25% 40%)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(220, 25%, 10%, 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(.25,.8,0.25,1)',
        'slide-up': 'slideUp 400ms cubic-bezier(.25,.8,0.25,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}