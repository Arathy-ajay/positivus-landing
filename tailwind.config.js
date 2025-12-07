/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        positivusGreen: "#B9FF66",
        positivusDark: "#191A23",
        positivusLight: "#F3F3F3"
      },
      fontFamily: {
        primary: ["Space Grotesk", "sans-serif"]
      },
      boxShadow: {
        card: "0 6px 0 rgba(25,26,35,0.95)"
      },
      borderRadius: {
        card: "28px"
      },
      fontSize: {
        h1: ["48px", { lineHeight: "56px", fontWeight: 700 }],
        lead: ["18px", { lineHeight: "28px" }]
      }
    }
  },
  plugins: []
};
