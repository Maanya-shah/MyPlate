import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Inter", "system-ui", "sans-serif"] },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary:   { DEFAULT: "hsl(var(--primary))",   foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        muted:     { DEFAULT: "hsl(var(--muted))",     foreground: "hsl(var(--muted-foreground))" },
        accent:    { DEFAULT: "hsl(var(--accent))",    foreground: "hsl(var(--accent-foreground))" },
        success:   { DEFAULT: "hsl(var(--success))",   foreground: "hsl(var(--success-foreground))" },
        warning:   { DEFAULT: "hsl(var(--warning))",   foreground: "hsl(var(--warning-foreground))" },
        danger:    { DEFAULT: "hsl(var(--danger))",    foreground: "hsl(var(--danger-foreground))" },
        info:      { DEFAULT: "hsl(var(--info))",      foreground: "hsl(var(--info-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
        card:      { DEFAULT: "hsl(var(--card))",      foreground: "hsl(var(--card-foreground))" },
        popover:   { DEFAULT: "hsl(var(--popover))",   foreground: "hsl(var(--popover-foreground))" },
        header:    { DEFAULT: "hsl(var(--header-bg))", foreground: "hsl(var(--header-foreground))" },
        placeholder: "hsl(var(--placeholder))",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [animate],
} satisfies Config;
