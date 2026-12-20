import { createContext, createElement, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import * as base from "@/data/project";
import type { Issue, MealCard, MealCardChecklist, Milestone, MilestoneDecision, Task } from "@/data/project";

/* project.ts stays the source of truth. Browser edits are stored as a small
   overlay of patches in localStorage and merged on top at runtime. */

const KEY = "myplate-overrides-v1";

interface Overrides {
  tasks: Record<string, Partial<Task>>;
  addedTasks: Task[];
  issues: Record<string, Partial<Issue>>;
  addedIssues: Issue[];
  mealCards: Record<number, { checklist?: Partial<MealCardChecklist>; passedFirstReview?: boolean | null }>;
  decisions: Record<string, MilestoneDecision>;
}
const empty = (): Overrides => ({ tasks: {}, addedTasks: [], issues: {}, addedIssues: [], mealCards: {}, decisions: {} });

function load(): Overrides {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...empty(), ...JSON.parse(raw) } : empty();
  } catch {
    return empty();
  }
}
function save(o: Overrides) {
  try { localStorage.setItem(KEY, JSON.stringify(o)); } catch { /* storage unavailable: edits stay in memory */ }
}

interface Store {
  tasks: Task[];
  issues: Issue[];
  mealCards: MealCard[];
  milestones: Milestone[];
  hasEdits: boolean;
  updateTask: (id: string, patch: Partial<Task>) => void;
  addTask: (t: Omit<Task, "id">) => void;
  updateIssue: (id: string, patch: Partial<Issue>) => void;
  addIssue: (i: Omit<Issue, "id">) => void;
  updateMealCard: (week: number, patch: { checklist?: Partial<MealCardChecklist>; passedFirstReview?: boolean | null }) => void;
  setDecision: (milestoneId: string, d: MilestoneDecision) => void;
  reset: () => void;
  exportData: () => void;
}

const Ctx = createContext<Store | null>(null);

const nextId = (prefix: string, ids: string[]) => {
  const n = ids.reduce((m, id) => Math.max(m, parseInt(id.replace(/\D/g, ""), 10) || 0), 0) + 1;
  return `${prefix}-${String(n).padStart(2, "0")}`;
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const [o, setO] = useState<Overrides>(load);
  useEffect(() => save(o), [o]);

  const tasks = useMemo(
    () => [...base.tasks, ...o.addedTasks].map(t => ({ ...t, ...o.tasks[t.id] })),
    [o.tasks, o.addedTasks],
  );
  const issues = useMemo(
    () => [...base.issues, ...o.addedIssues].map(i => ({ ...i, ...o.issues[i.id] })),
    [o.issues, o.addedIssues],
  );
  const mealCards = useMemo(
    () => base.mealCards.map(c => {
      const p = o.mealCards[c.week];
      if (!p) return c;
      return {
        ...c,
        checklist: { ...c.checklist, ...p.checklist },
        passedFirstReview: p.passedFirstReview !== undefined ? p.passedFirstReview : c.passedFirstReview,
      };
    }),
    [o.mealCards],
  );
  const milestones = useMemo(
    () => base.milestones.map(m => (o.decisions[m.id] ? { ...m, review: { ...m.review, decision: o.decisions[m.id] } } : m)),
    [o.decisions],
  );

  const updateTask = useCallback((id: string, patch: Partial<Task>) =>
    setO(p => ({ ...p, tasks: { ...p.tasks, [id]: { ...p.tasks[id], ...patch } } })), []);
  const addTask = useCallback((t: Omit<Task, "id">) =>
    setO(p => ({ ...p, addedTasks: [...p.addedTasks, { ...t, id: nextId("T", [...base.tasks, ...p.addedTasks].map(x => x.id)) }] })), []);
  const updateIssue = useCallback((id: string, patch: Partial<Issue>) =>
    setO(p => ({ ...p, issues: { ...p.issues, [id]: { ...p.issues[id], ...patch } } })), []);
  const addIssue = useCallback((i: Omit<Issue, "id">) =>
    setO(p => ({ ...p, addedIssues: [...p.addedIssues, { ...i, id: nextId("I", [...base.issues, ...p.addedIssues].map(x => x.id)) }] })), []);
  const updateMealCard = useCallback((week: number, patch: Overrides["mealCards"][number]) =>
    setO(p => {
      const prev = p.mealCards[week] ?? {};
      return { ...p, mealCards: { ...p.mealCards, [week]: {
        ...prev, ...patch, checklist: { ...prev.checklist, ...patch.checklist },
      } } };
    }), []);
  const setDecision = useCallback((id: string, d: MilestoneDecision) =>
    setO(p => ({ ...p, decisions: { ...p.decisions, [id]: d } })), []);
  const reset = useCallback(() => {
    try { localStorage.removeItem(KEY); } catch { /* ignore */ }
    setO(empty());
  }, []);

  const hasEdits = JSON.stringify(o) !== JSON.stringify(empty());

  const exportData = useCallback(() => {
    const data = {
      exportedAt: new Date().toISOString(),
      note: "Merged data (project.ts + browser edits). Copy changed sections back into src/data/project.ts.",
      goals: base.goals, team: base.team, timeline: base.timeline,
      milestones, initiatives: base.initiatives, sponsors: base.sponsors,
      surplusAllocations: base.surplusAllocations, mealCards,
      reachTargetPerCard: base.reachTargetPerCard, socialTotals: base.socialTotals,
      feedback: base.feedback, issues, tasks, goalResults: base.goalResults,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `myplate-data-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, [milestones, mealCards, issues, tasks]);

  const value: Store = {
    tasks, issues, mealCards, milestones, hasEdits,
    updateTask, addTask, updateIssue, addIssue, updateMealCard, setDecision, reset, exportData,
  };
  return createElement(Ctx.Provider, { value }, children);
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore must be used inside <StoreProvider>");
  return s;
}
