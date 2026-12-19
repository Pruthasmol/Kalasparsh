/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,jsx,mdx}",
    "./src/components/**/*.{js,jsx,mdx}",
    "./src/app/**/*.{js,jsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        watercolor: "#278FDF",
        royal: "#3156D9",
        purple: "#8B70DF",
        pink: "#EF78B9",
        lavender: "#C7A5EE",
        warmwhite: "#FFF9F5",
        ink: "#191727",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        hand: ["var(--font-hand)", "cursive"],
      },
      boxShadow: {
        editorial: "0 20px 60px -15px rgba(25, 23, 39, 0.12)",
        watercolor: "0 18px 45px -12px rgba(39, 143, 223, 0.28)",
        scrapbook: "0 14px 32px -10px rgba(25, 23, 39, 0.16)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #278FDF 0%, #3156D9 48%, #8B70DF 100%)",
        "creative-accent": "linear-gradient(135deg, #3156D9 0%, #8B70DF 55%, #EF78B9 100%)",
        "soft-wash": "radial-gradient(circle at 20% 20%, rgba(39, 143, 223, 0.14), transparent 55%), radial-gradient(circle at 80% 15%, rgba(239, 120, 185, 0.14), transparent 50%), radial-gradient(circle at 60% 85%, rgba(199, 165, 238, 0.18), transparent 55%)",
      },
    },
  },
  plugins: [],
};
