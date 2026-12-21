import { real, ph, type Val } from "@/lib/placeholder";

/* ════════════════════════════════════════════════════════════════════
   MyPlate: SINGLE SOURCE OF TRUTH for every number on the dashboard.
   real(x) = confirmed value · ph(x) = SAMPLE value (shows a SAMPLE pill)
   ""      = LEAVE BLANK (shows "To be added")
   Never put personal information (emails, phones, student names) here.
   ════════════════════════════════════════════════════════════════════ */

// ───────────────────────── Types ─────────────────────────
export type GoalId = 1 | 2 | 3;
export type MilestoneDecision = "Go" | "Adjust" | "Pending";
export type TaskStatus = "Not Started" | "In Progress" | "Ongoing" | "On Hold" | "Complete";
export type Priority = "High" | "Medium" | "Low";
export type IssueStatus = "Open" | "Monitoring" | "Resolved";
export type Area = "Schedule" | "Budget" | "Quality";
export type SponsorStatus = "Received" | "Committed" | "Planned";
export type Month = "September" | "October" | "November" | "December";

export const TASK_STATUSES: TaskStatus[] = ["Not Started", "In Progress", "Ongoing", "On Hold", "Complete"];
export const PRIORITIES: Priority[] = ["High", "Medium", "Low"];
export const ISSUE_STATUSES: IssueStatus[] = ["Open", "Monitoring", "Resolved"];
export const AREAS: Area[] = ["Schedule", "Budget", "Quality"];
export const MONTHS: Month[] = ["September", "October", "November", "December"];
export const DECISIONS: MilestoneDecision[] = ["Go", "Adjust", "Pending"];

export interface Activity {
  name: string;
  plannedStart: string; plannedEnd: string;   // ISO dates
  actualStart: string;  actualEnd: string;
  note?: string;
}
export interface Milestone {
  id: string; number: 1 | 2 | 3 | 4; name: string;
  plannedStart: string; plannedEnd: string;
  activities: Activity[];
  review: { date: string; criteria: string; decision: MilestoneDecision; notes: string };
}
export interface Sponsor {
  id: string; name: string;
  type: "Monetary" | "In-Kind";
  value: Val<number>;
  status: SponsorStatus;          // Totals count Received + Committed only
  initiativeId: string;
  description: string;
}
export interface Initiative {
  id: string; name: string; goals: GoalId[];
  date: string;
  expenses: { item: string; amount: Val<number> }[];
  attendance: Val<number | null>;
  teamFunded: boolean;            // true = paid by team (not sponsor money)
  notes: string;
}
export interface MealCardChecklist {
  ingredients: boolean | null; instructions: boolean | null; prepTime: boolean | null;
  costPerServing: boolean | null; nutrition: boolean | null; budgetTips: boolean | null;
}
export interface MealCard {
  week: number;
  name: string;                   // LEAVE BLANK
  postDate: string;
  costPerServing: Val<number | null>;
  checklist: MealCardChecklist;   // null = not yet checked
  passedFirstReview: boolean | null;
  reach: Val<number>;
}
export interface FeedbackRow {
  initiativeId: string; responses: Val<number>;
  satisfaction: Val<number>;      // average out of 5
  awarenessPct: Val<number>;      // % reporting improved understanding
  confidencePct: Val<number>;     // % reporting more confidence
  topFeedback: string;
  changeMade: string;
}
export interface Issue {
  id: string; title: string; description: string;
  detectedThrough: string; areas: Area[];
  owner: string;                  // department, never a person's name
  response: string; result: Val<string>;
  status: IssueStatus;
  inRiskPlan: boolean | null;     // was it anticipated in the Risk Management Plan?
  dateIdentified: string;
}
export interface Task {
  id: string; title: string; description: string;
  department: string; status: TaskStatus; priority: Priority;
  month: Month;
  due: string;
}
export interface GoalResult {
  goal: GoalId; name: string; metric: string;
  target: Val<number>; actual: Val<number>;
  unit: "count" | "percent" | "currency";
  higherIsBetter: boolean;
}

// ───────────────────────── Goals ─────────────────────────
export const goals: Record<GoalId, { name: string; description: string }> = {
  1: { name: "Awareness", description: "Raise awareness of affordable healthy eating among students." },
  2: { name: "Skills", description: "Develop practical cooking and meal-planning skills." },
  3: { name: "Partnerships", description: "Establish community partnerships to support student learning." },
};

// ───────────────────────── Team ─────────────────────────
export const team = {
  leads: real(3),
  executiveApplications: real(24),
  executivesRecruited: real(12),
  departments: ["", "", "", ""] as string[],   // LEAVE BLANK: 4 real department names
};

// ───────────────────────── Schedule ─────────────────────────
/** Gantt chart time window. */
export const timeline = { start: "2026-08-17", end: "2027-01-04" };

export const milestones: Milestone[] = [
  {
    id: "m1", number: 1, name: "Setting the Table",
    plannedStart: "2026-08-17", plannedEnd: "2026-09-20",
    activities: [
      { name: "Project Planning",       plannedStart: "2026-08-17", plannedEnd: "2026-08-31", actualStart: "2026-08-17", actualEnd: "2026-08-31" },
      { name: "Executive Recruitment",  plannedStart: "2026-09-08", plannedEnd: "2026-09-20", actualStart: "2026-09-08", actualEnd: "2026-09-20" },
    ],
    review: { date: "2026-09-20", criteria: "Objectives, brand, demographics and executive team in place", decision: "Go", notes: "12 executives recruited across 4 departments" },
  },
  {
    id: "m2", number: 2, name: "Serving Awareness",
    plannedStart: "2026-09-21", plannedEnd: "2026-10-29",
    activities: [
      { name: "Budget Bites Online Competition", plannedStart: "2026-09-21", plannedEnd: "2026-10-09", actualStart: "2026-09-21", actualEnd: "2026-10-29",
        note: "Deadline extended Oct 9 → Oct 29 after participation metrics showed low visibility" },
      { name: "Trick or Treat Event",   plannedStart: "2026-10-28", plannedEnd: "2026-10-29", actualStart: "2026-10-28", actualEnd: "2026-10-29" },
    ],
    review: { date: "2026-10-09", criteria: "Competition participation on track; Trick or Treat approved", decision: "Adjust", notes: "Low submissions → extended deadline and increased promotion" },
  },
  {
    id: "m3", number: 3, name: "From Plan to Plate",
    plannedStart: "2026-11-15", plannedEnd: "2026-12-13",
    activities: [
      { name: "Cooking Workshop #1",    plannedStart: "2026-11-15", plannedEnd: "2026-11-15", actualStart: "2026-11-15", actualEnd: "2026-11-15" },
      { name: "Healthy Eating Seminar", plannedStart: "2026-12-04", plannedEnd: "2026-12-04", actualStart: "2026-12-04", actualEnd: "2026-12-04" },
      { name: "Cooking Workshop #2",    plannedStart: "2026-12-13", plannedEnd: "2026-12-13", actualStart: "2026-12-13", actualEnd: "2026-12-13" },
    ],
    review: { date: "2026-12-13", criteria: "Both workshops and seminar delivered within budget", decision: "Go", notes: "Cost per student reduced $6.71 → $4.40" },
  },
  {
    id: "m4", number: 4, name: "Pushing Past the Plate",
    plannedStart: "2026-09-21", plannedEnd: "2027-01-04",
    activities: [
      { name: "Weekly Meal Cards",            plannedStart: "2026-09-21", plannedEnd: "2026-12-28", actualStart: "2026-09-21", actualEnd: "2026-12-28" },
      { name: "Project Evaluation & Closing", plannedStart: "2026-12-14", plannedEnd: "2027-01-04", actualStart: "2026-12-14", actualEnd: "2027-01-04" },
    ],
    review: { date: "2027-01-04", criteria: "Final metrics evaluated, resources handed off", decision: "Pending", notes: "" },
  },
];

// ───────────────────────── Initiatives (budget) ─────────────────────────
export const initiatives: Initiative[] = [
  { id: "comp", name: "Budget Bites Online Competition", goals: [1], date: "2026-09-21",
    expenses: [], attendance: real(null), teamFunded: false, notes: "Grand prize gift card" },
  { id: "tot", name: "Trick or Treat Event", goals: [1], date: "2026-10-28",
    expenses: [
      { item: "Owala reusable water bottle (prize)", amount: real(28.24) },
      { item: "Bucket + bags", amount: real(75.0, "Update when final receipt arrives") },
    ],
    attendance: real(null), teamFunded: true, notes: "200+ healthy popcorn coupons" },
  { id: "w1", name: "Cooking Workshop #1: Build Your Own Bowl", goals: [2], date: "2026-11-15",
    expenses: [ { item: "Food", amount: real(107.2) }, { item: "Supplies", amount: real(27.0) } ],
    attendance: real(20), teamFunded: false, notes: "" },
  { id: "seminar", name: "Healthy Eating Seminar", goals: [1, 2], date: "2026-12-04",
    expenses: [], attendance: real(null), teamFunded: false, notes: "Food fully donated" },
  { id: "w2", name: "Cooking Workshop #2: Pasta Meal Prep", goals: [2], date: "2026-12-13",
    expenses: [ { item: "Food", amount: real(75.0) }, { item: "Supplies", amount: real(35.0) } ],
    attendance: real(25), teamFunded: false, notes: "" },
  { id: "cards", name: "Weekly Meal Cards", goals: [1, 2], date: "2026-09-21",
    expenses: [], attendance: real(null), teamFunded: false, notes: "Weekly prizes for participating students" },
  { id: "app", name: "MyPlate App Analytics", goals: [2], date: "2026-10-01",
    expenses: [], attendance: real(null), teamFunded: false, notes: "Usage and engagement tracking" },
];

// ───────────────────────── Sponsors ─────────────────────────
export const sponsors: Sponsor[] = [
  { id: "tims",    name: "Tim Hortons",           type: "In-Kind",  value: real(25),   status: "Received",  initiativeId: "comp",    description: "$25 gift card: competition grand prize" },
  { id: "kernels", name: "Kernels",               type: "In-Kind",  value: real(1000), status: "Received",  initiativeId: "tot",     description: "200+ free popcorn coupons" },
  { id: "muse1",   name: "Muse 3D Studios",       type: "In-Kind",  value: real(104),  status: "Received",  initiativeId: "tot",     description: "Custom 3D-printed prizes (retail value)" },
  { id: "gc50",    name: "Event Sponsor",         type: "In-Kind",  value: real(50),   status: "Received",  initiativeId: "tot",     description: "$50 gift card for event winners" },
  { id: "longos",  name: "Longos (Applewood)",    type: "Monetary", value: real(50),   status: "Received",  initiativeId: "w1",      description: "$50 store gift card" },
  { id: "levelup", name: "Level Up Math Academy", type: "Monetary", value: real(100),  status: "Received",  initiativeId: "w1",      description: "Funding toward supplies" },
  { id: "pizza",   name: "Pizza Pizza",           type: "In-Kind",  value: real(200),  status: "Received",  initiativeId: "seminar", description: "Food for seminar" },
  { id: "costco",  name: "Costco",                type: "Monetary", value: real(100),  status: "Received",  initiativeId: "w2",      description: "Funding" },
  { id: "mcdadi",  name: "Sam McDadi",            type: "Monetary", value: real(100),  status: "Received",  initiativeId: "w2",      description: "Funding" },
  { id: "muse2",   name: "Muse 3D Studios",       type: "In-Kind",  value: real(150),  status: "Received",  initiativeId: "cards",   description: "Weekly $10 prizes" },
  { id: "workday", name: "Workday",               type: "In-Kind",  value: real(400),  status: "Committed", initiativeId: "app",     description: "Analytics software (committed)" },
];

// ───────────────────────── Surplus ledger ─────────────────────────
export const surplusAllocations = [
  { date: "2026-11-16", source: "Workshop #1 surplus", destination: "Printed flyers and awareness campaigns", amount: real(15.8) },
  { date: "2026-12-14", source: "Workshop #2 surplus", destination: "Awareness campaigns and Greenhouse Fund", amount: real(90.0) },
];

// ───────────────────────── Quality: meal cards ─────────────────────────
// For each card: fill in passedFirstReview (true or false) and real reach from Instagram Insights.
const cardNames = [
  "Veggie Fried Rice", "No-Bake Energy Bites", "Breakfast Burrito", "Frozen Yogurt Bark",
  "Apple Nachos", "Pita Pizzas", "Banana Oat Pancakes", "Peanut Noodle Bowl",
  "Microwave Mug Omelette", "Loaded Sweet Potato", "PB Banana Overnight Oats",
  "Cottage Cheese Pasta", "Chickpea Salad Sandwich", "Tuna Melt Muffins",
  "",   // Week 15: add the recipe name
];

// true = passed first review, false = needed fixes, null = not recorded
const firstReview: (boolean | null)[] = [
  null, null, null, null, null, null, null, null, null, null, null, null, null, null, null,
];

// Real reach per post from Instagram Insights (Week 1 → Week 15)
const reach: (number | null)[] = [
  null, null, null, null, null, null, null, null, null, null, null, null, null, null, null,
];

export const mealCards: MealCard[] = cardNames.map((name, i) => ({
  week: i + 1,
  name,
  postDate: "",
  costPerServing: real(null),
  checklist: { ingredients: true, instructions: true, prepTime: true,
               costPerServing: true, nutrition: true, budgetTips: true },
  passedFirstReview: firstReview[i],
  reach: reach[i] === null ? ph(0, "Add Instagram Insights reach") : real(reach[i] as number),
}));
export const reachTargetPerCard = ph(500, "Set real weekly target");
export const socialTotals = { views: real(28000), accountsReached: real(8500), cardsPublished: real(15) };

// ───────────────────────── Quality: feedback ─────────────────────────
export const feedback: FeedbackRow[] = [
  { initiativeId: "w1", responses: ph(18), satisfaction: ph(4.4), awarenessPct: ph(85), confidencePct: ph(80),
    topFeedback: "", changeMade: "" },               // LEAVE BLANK
  { initiativeId: "seminar", responses: ph(40), satisfaction: ph(4.3), awarenessPct: ph(82), confidencePct: ph(75),
    topFeedback: "", changeMade: "" },               // LEAVE BLANK
  { initiativeId: "w2", responses: ph(23), satisfaction: ph(4.7), awarenessPct: ph(90), confidencePct: ph(88),
    topFeedback: "", changeMade: "" },               // LEAVE BLANK
];

// ───────────────────────── Controlling: issue log ─────────────────────────
export const issues: Issue[] = [
  { id: "I-01", title: "Limited team capacity",
    description: "Competing commitments limited the three leads' ability to run multiple initiatives.",
    detectedThrough: "Milestone 1 planning review", areas: ["Schedule"], owner: "Project Leads",
    response: "Opened executive applications (Sept 8–20) and divided work into four departments.",
    result: real("24 applications; 12 executives recruited across 4 departments"),
    status: "Resolved", inRiskPlan: null, dateIdentified: "2026-08-31" },
  { id: "I-02", title: "Low competition participation",
    description: "Limited campaign visibility reduced Budget Bites engagement.",
    detectedThrough: "Participation metrics at Milestone 2 check-in", areas: ["Schedule", "Quality"], owner: "Marketing",
    response: "Extended deadline from Oct 9 to Oct 29; increased promotion through events and social media.",
    result: ph("Submissions rose from 6 to 18", "Replace with real before/after counts"),
    status: "Resolved", inRiskPlan: null, dateIdentified: "2026-10-09" },
  { id: "I-03", title: "Unaligned sponsorship funding",
    description: "Sponsor contributions did not match individual event costs.",
    detectedThrough: "Budget tracker review after each event", areas: ["Budget"], owner: "Sponsorship",
    response: "Pooled all monetary sponsorships and created a surplus allocation strategy.",
    result: real("Costs largely covered by partners; surplus reinvested"),
    status: "Resolved", inRiskPlan: null, dateIdentified: "2026-11-16" },
  { id: "I-04", title: "High food costs at Workshop #1",
    description: "Food accounted for most of Workshop #1 spending.",
    detectedThrough: "Cost-per-student tracking", areas: ["Budget"], owner: "Events",
    response: "Selected a pasta-based recipe and purchased staples in bulk for Workshop #2.",
    result: real("Cost per student reduced $6.71 → $4.40"),
    status: "Resolved", inRiskPlan: null, dateIdentified: "2026-11-16" },
  // ⚠ I-04 response must be CONFIRMED by the lead before using in the report.
];

// ───────────────────────── Controlling: task board ─────────────────────────
// SAMPLE tasks based on October; lead will replace with the real task list.
// Set tasksAreSample to false once the real task list is in.
export const tasksAreSample = true;
export const taskBoardDefaultMonth: Month = "October";
export const tasks: Task[] = [
  { id: "T-01", title: "Budget Bites promotion push", description: "New posts, reminders and in-school promotion after deadline extension", department: "Marketing", status: "In Progress", priority: "High", month: "October", due: "2026-10-29" },
  { id: "T-02", title: "Trick or Treat approval", description: "Submit event proposal to school administration", department: "Events", status: "Complete", priority: "High", month: "October", due: "2026-10-10" },
  { id: "T-03", title: "Secure Trick or Treat sponsors", description: "Confirm Kernels coupons and Muse 3D Studios prizes", department: "Sponsorship", status: "In Progress", priority: "High", month: "October", due: "2026-10-24" },
  { id: "T-04", title: "Workshop sponsor outreach", description: "Contact local businesses for November workshop funding", department: "Sponsorship", status: "Not Started", priority: "Medium", month: "October", due: "2026-10-31" },
  { id: "T-05", title: "Weekly meal cards", description: "Design, review against checklist, and post", department: "Education", status: "Ongoing", priority: "Medium", month: "October", due: "2026-10-31" },
];

// ───────────────────────── Results (Evaluation) ─────────────────────────
// Targets are SAMPLE until the team confirms its initial goals.
export const goalResults: GoalResult[] = [
  { goal: 1, name: "Awareness",    metric: "Accounts reached",                    target: ph(5000), actual: real(8500), unit: "count",   higherIsBetter: true },
  { goal: 1, name: "Awareness",    metric: "Participants reporting improved understanding", target: ph(75), actual: ph(86), unit: "percent", higherIsBetter: true },
  { goal: 2, name: "Skills",       metric: "Students trained in hands-on workshops", target: ph(40), actual: real(45), unit: "count", higherIsBetter: true },
  { goal: 2, name: "Skills",       metric: "Participants reporting more confidence", target: ph(70), actual: ph(84), unit: "percent", higherIsBetter: true },
  { goal: 3, name: "Partnerships", metric: "Community partners secured",          target: ph(5),    actual: real(9),    unit: "count",   higherIsBetter: true },
  { goal: 3, name: "Partnerships", metric: "% of costs covered by partners",      target: ph(75),   actual: real(0),    unit: "percent", higherIsBetter: true },
  // ⚠ The last row's actual is overwritten at runtime with calc.coverage() so it always matches the budget.
];
/** Index into goalResults of the row whose actual is replaced by calc.coverage(). */
export const COVERAGE_RESULT_INDEX = 5;
