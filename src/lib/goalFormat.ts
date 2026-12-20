import type { GoalResult } from "@/data/project";
import type { Fmt } from "@/lib/format";

export const unitFormat = (u: GoalResult["unit"]): Fmt => (u === "percent" ? "percent" : u === "currency" ? "currency" : "number");
