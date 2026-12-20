export const PUBLIC_TABS = [
  { id: "home", label: "Home" },
  { id: "recipes", label: "Recipes" },
  { id: "pantry", label: "Pantry" },
  { id: "impact", label: "Impact" },
] as const;
export type PublicTabId = (typeof PUBLIC_TABS)[number]["id"];
export const isPublicTab = (s: string | undefined): s is PublicTabId => PUBLIC_TABS.some(t => t.id === s);
