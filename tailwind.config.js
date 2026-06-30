/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",   // Bright blue
        accent: "#f97316",    // Orange
        secondary: "#64748b", // Muted gray-blue
        muted: "#e5e7eb",     // Light gray
      },
      fontFamily: {
        display: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 12px rgba(0,0,0,0.1)",
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        ".section": {
          padding: "4rem 2rem", // py-16 px-8 equivalent
        },
      });
    },
  ],
};
