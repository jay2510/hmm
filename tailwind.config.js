/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}","./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: { brand: { DEFAULT: "#0f172a", 800:"#0f172a", 700:"#1f2937" }, gold: "#d4af37" },
      boxShadow: { soft: "0 10px 30px rgba(2,6,23,0.08)" },
      keyframes: {
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } }
      },
      animation: {
        marquee: "marquee 35s linear infinite"
      }
    }
  },
  plugins: []
}
