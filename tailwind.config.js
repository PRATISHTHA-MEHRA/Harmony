/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // Enables dark mode using a 'class'
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}", // Include JS/TS files for Tailwind scanning
  ],
  theme: {
    extend: {
      fontFamily: {
        outfit: ["Outfit", "sans-serif"], // Custom font
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        border: "hsl(var(--border))",
        card: "hsl(var(--card))",
        "card-foreground": "hsl(var(--card-foreground))",
        input: "hsl(var(--input))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        secondary: "hsl(var(--secondary))",
        "secondary-foreground": "hsl(var(--secondary-foreground))",
        accent: "hsl(var(--accent))",
        "accent-foreground": "hsl(var(--accent-foreground))",
        destructive: "hsl(var(--destructive))",
        "destructive-foreground": "hsl(var(--destructive-foreground))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        ring: "hsl(var(--ring))",
        popover: "hsl(var(--popover))",
        "popover-foreground": "hsl(var(--popover-foreground))",
      },

      //   // For backgrounds
      //   background: "hsl(var(--background))",
      //   card: "hsl(var(--card))",
      //   popover: "hsl(var(--popover))",
      //   primary: "hsl(var(--primary))",
      //   secondary: "hsl(var(--secondary))",
      //   accent: "hsl(var(--accent))",
      //   destructive: "hsl(var(--destructive))",
      //   muted: "hsl(var(--muted))",
      //   input: "hsl(var(--input))",
      //   ring: "hsl(var(--ring))",

      //   // For borders
      //   border: "hsl(var(--border))",
      // },
      backgroundColor: {
        background: "hsl(var(--background))",
        card: "hsl(var(--card))",
        popover: "hsl(var(--popover))",
        primary: "hsl(var(--primary))",
        secondary: "hsl(var(--secondary))",
        accent: "hsl(var(--accent))",
        destructive: "hsl(var(--destructive))",
        muted: "hsl(var(--muted))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
      },
      textColor: {
        foreground: "hsl(var(--foreground))",
        "card-foreground": "hsl(var(--card-foreground))",
        "popover-foreground": "hsl(var(--popover-foreground))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        "secondary-foreground": "hsl(var(--secondary-foreground))",
        "accent-foreground": "hsl(var(--accent-foreground))",
        "destructive-foreground": "hsl(var(--destructive-foreground))",
        "muted-foreground": "hsl(var(--muted-foreground))",
      },
      // borderColor: {
      //   border: "hsl(var(--border))",
      // },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        glow: "0 0 40px hsl(16 90% 60% / 0.3)",
        card: "0 8px 32px hsl(0 0% 0% / 0.3)",
        player: "0 -4px 24px hsl(0 0% 0% / 0.5)",
      },
      backgroundImage: {
        "gradient-aurora": "linear-gradient(135deg, hsl(16 90% 60% / 0.3), hsl(280 70% 60% / 0.3), hsl(200 80% 50% / 0.2))",
        "gradient-card": "linear-gradient(145deg, hsl(240 10% 12%), hsl(240 10% 8%))",
        "gradient-player": "linear-gradient(180deg, hsl(240 10% 8% / 0.95), hsl(240 10% 6%))",
        "gradient-primary": "linear-gradient(135deg, hsl(16 90% 55%), hsl(30 95% 60%))",
        "gradient-accent": "linear-gradient(135deg, hsl(280 70% 55%), hsl(320 80% 60%))",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
};
