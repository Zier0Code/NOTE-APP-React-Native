/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: "class", // Enable dark mode support
  theme: {
    extend: {
      colors: {
        // Define your custom colors here
        primary: "#3C3B3B", // Example primary color
        accent1: "#FF8F8F", // Example accent color
        accent2: "#E6E171", // Another accent color
        accent3: "#B5FF84", // Lighter accent color
        accent4: "#B1A3FF", // Very light accent color
        backgroundlight: "#D9D9D9", // Light background color
        backgroundligh: "#1E1E1E",
      },
      fontFamily: {
        // Define your custom fonts here
        sans: ["Inter", "sans-serif"], // Example font family
        roboto: ["Roboto", "sans-serif"], // Another example font family
      },
    },
  },
  plugins: [],
};
