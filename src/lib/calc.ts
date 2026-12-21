import {
  initiatives, sponsors, goalResults, COVERAGE_RESULT_INDEX,
  type GoalResult, type MealCard, type Sponsor,
} from "@/data/project";
import type { Val } from "@/lib/placeholder";
import { differenceInDays, parseISO } from "date-fns";
import type { Activity } from "@/data/project";

/* Every formula lives here. Each returns Val<number> and is a placeholder
   if ANY of its inputs was a placeholder. Only Received + Committed sponsors
   count toward totals. */

export const counts = (s: { status: string }) => s.status === "Received" || s.status === "Committed";

const round2 = (n: number) => Math.round(n * 100) / 100;

export const sum = (vals: Val<number>[]): Val<number> => ({
  value: round2(vals.reduce((a, v) => a + v.value, 0)),
  placeholder: vals.some(v => v.placeholder),
});
const div = (a: Val<number>, b: Val<number>): Val<number> => ({
  value: b.value === 0 ? 0 : a.value / b.value, placeholder: a.placeholder || b.placeholder,
});

const initiative = (id: string) => {
  const i = initiatives.find(x => x.id === id);
  if (!i) throw new Error(`Unknown initiative "${id}"`);
  return i;
};

export const initiativeExpense = (id: string) => sum(initiative(id).expenses.map(e => e.amount));

export const totalExpenses = () => sum(initiatives.flatMap(i => i.expenses.map(e => e.amount)));

export const teamFundedExpenses = () =>
  sum(initiatives.filter(i => i.teamFunded).flatMap(i => i.expenses.map(e => e.amount)));

/** Expenses paid from pooled sponsor money (= total − team-funded). */
export const sponsorFundedExpenses = (): Val<number> => {
  const te = totalExpenses(), tf = teamFundedExpenses();
  return { value: round2(te.value - tf.value), placeholder: te.placeholder || tf.placeholder };
};

export const monetarySponsorship = () =>
  sum(sponsors.filter(s => s.type === "Monetary" && counts(s)).map(s => s.value));

export const inKindContributions = () =>
  sum(sponsors.filter(s => s.type === "In-Kind" && counts(s)).map(s => s.value));

export const totalPartnerSupport = () => sum([monetarySponsorship(), inKindContributions()]);

/** Counted sponsor value (monetary + in-kind) attached to one initiative. */
export const initiativeSponsorship = (id: string) =>
  sum(sponsors.filter(s => s.initiativeId === id && counts(s)).map(s => s.value));

export const initiativeSponsors = (id: string, includePlanned = false): Sponsor[] =>
  sponsors.filter(s => s.initiativeId === id && (includePlanned || counts(s)));

/** Total project value = what was spent + value of donated goods/services. */
export const totalProjectValue = () => sum([totalExpenses(), inKindContributions()]);

/** % of total project value covered by partners (everything except team-funded spending). */
export const coverage = (): Val<number> => {
  const tv = totalProjectValue(), tf = teamFundedExpenses();
  return {
    value: tv.value === 0 ? 0 : ((tv.value - tf.value) / tv.value) * 100,
    placeholder: tv.placeholder || tf.placeholder,
  };
};

/** Partner support generated for every $1 spent. */
export const partnerPerDollar = () => div(totalPartnerSupport(), totalExpenses());

/** Surplus = monetary sponsorship − sponsor-funded expenses. */
export const surplus = (): Val<number> => {
  const m = monetarySponsorship(), sf = sponsorFundedExpenses();
  return { value: round2(m.value - sf.value), placeholder: m.placeholder || sf.placeholder };
};

export const costPerStudent = (id: string): Val<number> | null => {
  const i = initiative(id);
  // No recorded spending (e.g. fully donated) or no attendance → not meaningful.
  if (i.expenses.length === 0 || i.attendance.value == null || i.attendance.value === 0) return null;
  return div(initiativeExpense(id), { value: i.attendance.value, placeholder: i.attendance.placeholder });
};

/** Variance % = (actual − target) ÷ target × 100. Use this EVERYWHERE; never hand-type a %. */
export const variancePct = (actual: Val<number>, target: Val<number>): Val<number> => ({
  value: target.value === 0 ? 0 : ((actual.value - target.value) / target.value) * 100,
  placeholder: actual.placeholder || target.placeholder,
});

export const partnerCount = () =>
  new Set(sponsors.filter(counts).map(s => s.name || s.id)).size;

/** Goal results with the coverage row always computed from the budget. */
export const getGoalResults = (): GoalResult[] =>
  goalResults.map((g, i) => (i === COVERAGE_RESULT_INDEX ? { ...g, actual: coverage() } : g));

export type GoalStatus = "Exceeded" | "Met" | "Not Met";
export const goalStatus = (g: GoalResult): GoalStatus => {
  const v = variancePct(g.actual, g.target).value * (g.higherIsBetter ? 1 : -1);
  const r = Math.round(v * 10) / 10; // compare at displayed precision
  return r > 0 ? "Exceeded" : r === 0 ? "Met" : "Not Met";
};

/** First-pass yield: meal cards that passed their first review. null if nothing recorded. */
export const firstPassYield = (cards: MealCard[]) => {
  const recorded = cards.filter(c => c.passedFirstReview !== null);
  if (recorded.length === 0) return null;
  const passed = cards.filter(c => c.passedFirstReview === true).length;
  return { passed, total: cards.length, pct: (passed / cards.length) * 100 };
};

/** Days an activity finished after its planned end (0 if on time or early). */
export const slipDays = (a: Pick<Activity, "plannedEnd" | "actualEnd">) =>
  Math.max(0, differenceInDays(parseISO(a.actualEnd), parseISO(a.plannedEnd)));

/** True for a single-day event (planned and actual both start and end on the same day). */
export const isOneDay = (a: Pick<Activity, "plannedStart" | "plannedEnd" | "actualStart" | "actualEnd">) =>
  a.plannedStart === a.plannedEnd && a.actualStart === a.actualEnd;
