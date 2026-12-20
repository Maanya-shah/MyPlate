import { cn } from "@/lib/utils";

// Optional image logo: drop a file at src/assets/logo.png and it replaces the drawn logo automatically.
const found = import.meta.glob<string>("../../assets/logo.png", { eager: true, import: "default" });
const logoUrl = Object.values(found)[0];

const PALETTES = {
  /** On the dark green header. */
  dark: { ring: "#FFFFFF", top: "#0B2E1E", bottom: "#8FCB4A", ink: "#FFFFFF" },
  /** On white cards. */
  light: { ring: "hsl(152 55% 20%)", top: "hsl(152 55% 20%)", bottom: "hsl(145 50% 38%)", ink: "#FFFFFF" },
};

/** MyPlate plate logo: four food-group quadrants (grains, protein, fruit, vegetables). */
export function LogoMark({ size = 40, variant = "dark", className }: { size?: number; variant?: keyof typeof PALETTES; className?: string }) {
  const c = PALETTES[variant];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} role="img" aria-label="MyPlate logo">
      <path d="M50 3 A47 47 0 0 1 97 50 L50 50 Z" fill={c.top} />
      <path d="M97 50 A47 47 0 0 1 50 97 L50 50 Z" fill={c.bottom} />
      <path d="M50 97 A47 47 0 0 1 3 50 L50 50 Z" fill={c.bottom} />
      <path d="M3 50 A47 47 0 0 1 50 3 L50 50 Z" fill={c.top} />
      <circle cx="50" cy="50" r="47" fill="none" stroke={c.ring} strokeWidth="4" />
      {/* broccoli */}
      <circle cx="27" cy="24" r="7" fill={c.ink} />
      <circle cx="21" cy="30" r="6" fill={c.ink} />
      <circle cx="33" cy="30" r="6" fill={c.ink} />
      <rect x="25" y="32" width="4" height="8" fill={c.ink} />
      {/* wheat */}
      <line x1="72" y1="18" x2="72" y2="38" stroke={c.ink} strokeWidth="3" />
      <path d="M72 20 l-6 -4 M72 20 l6 -4 M72 26 l-6 -4 M72 26 l6 -4 M72 32 l-6 -4 M72 32 l6 -4" stroke={c.ink} strokeWidth="2.5" fill="none" />
      {/* apple */}
      <circle cx="27" cy="72" r="10" fill={c.ink} />
      <path d="M27 62 q2 -4 6 -3" stroke={c.ink} strokeWidth="2.5" fill="none" />
      {/* fish */}
      <path d="M64 72 q10 -10 20 0 q-10 10 -20 0 Z" fill={c.ink} />
      <path d="M64 72 l-6 -5 v10 Z" fill={c.ink} />
    </svg>
  );
}

export function Logo({ className, size = 40, variant = "dark" }: { className?: string; size?: number; variant?: keyof typeof PALETTES }) {
  if (logoUrl) {
    return <img src={logoUrl} alt="MyPlate logo" style={{ width: size, height: size }} className={cn("rounded-full bg-white object-contain", className)} />;
  }
  return <LogoMark size={size} variant={variant} className={cn("shrink-0", className)} />;
}
