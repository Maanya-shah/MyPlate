export type Tone = "success" | "warning" | "danger" | "muted" | "info" | "primary";

/** Light tinted backgrounds with dark text so labels stay readable. */
export const toneClasses: Record<Tone, string> = {
  success: "bg-success/10 text-emerald-800 border-success/30",
  warning: "bg-warning/15 text-amber-800 border-warning/40",
  danger: "bg-danger/10 text-red-700 border-danger/30",
  muted: "bg-muted text-muted-foreground border-border",
  info: "bg-info/10 text-sky-800 border-info/30",
  primary: "bg-primary/10 text-primary border-primary/30",
};

export const toneDot: Record<Tone, string> = {
  success: "bg-success", warning: "bg-warning", danger: "bg-danger",
  muted: "bg-muted-foreground/50", info: "bg-info", primary: "bg-primary",
};

/** Section 3.3 status → colour rules. Text is always shown alongside the colour. */
export function statusTone(status: string, priority?: string): Tone {
  switch (status) {
    case "Complete": case "Go": case "On Track": case "Met": case "Passed":
    case "Exceeded": case "Resolved": case "Received":
      return "success";
    case "In Progress": case "Adjust": case "At Risk": case "Ongoing":
    case "Monitoring": case "Committed":
      return "warning";
    case "Off Track": case "Not Met": case "Open": case "Failed":
      return "danger";
    case "Not Started":
      return priority === "High" ? "danger" : "muted";
    default: // On Hold, Pending, Planned, No target
      return "muted";
  }
}
