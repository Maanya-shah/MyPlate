export const TABS = [
  { id: "overview", label: "Overview" },
  { id: "schedule", label: "Schedule" },
  { id: "budget", label: "Budget" },
  { id: "quality", label: "Quality" },
  { id: "issues", label: "Issues & Tasks" },
  { id: "results", label: "Results" },
] as const;
export type TabId = (typeof TABS)[number]["id"];
export const isTab = (s: string | undefined): s is TabId => TABS.some(t => t.id === s);
