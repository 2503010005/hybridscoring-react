export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {

      colors: {

        mocha: {

          bg: "#F5F1EB",
          bg2: "#EFE7DD",

          primary: "#8B5E3C",
          secondary: "#6F4A2D",

          accent: "#C5A78A",

          text: "#3E2C23",
          soft: "#7C6A58",

          border: "#E7DED4",

          card: "#FFFFFF"

        }

      },

      borderRadius: {

        xl2: "22px",
        xl3: "30px"

      },

      boxShadow: {

        mocha:
          "0 12px 30px rgba(0,0,0,0.08)",

        soft:
          "0 8px 20px rgba(0,0,0,0.05)"

      },

      backgroundImage: {

        mocha:
          "linear-gradient(135deg,#F5F1EB 0%,#EFE7DD 100%)",

        hero:
          "linear-gradient(135deg,#8B5E3C 0%,#6F4A2D 100%)"

      }

    }
  },

  plugins: [],
}