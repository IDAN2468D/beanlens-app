/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#6F4E37", // Coffee Brown
        secondary: "#A67B5B", // Light Coffee
        background: "#FAF9F6", // Off-white/Cream
        accent: "#ECB176", // Golden coffee accent
        surface: "#FFFFFF",
      },
    },
  },
  plugins: [],
};
