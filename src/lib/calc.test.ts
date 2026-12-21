import { describe, it, expect } from "vitest";
import * as c from "./calc";
import { goalResults, COVERAGE_RESULT_INDEX } from "@/data/project";

describe("budget calculations (Workday Committed, all values confirmed)", () => {
  it("totalExpenses", () => expect(c.totalExpenses().value).toBeCloseTo(347.44, 2));
  it("teamFundedExpenses", () => expect(c.teamFundedExpenses().value).toBeCloseTo(103.24, 2));
  it("sponsorFundedExpenses", () => expect(c.sponsorFundedExpenses().value).toBeCloseTo(244.2, 2));
  it("monetarySponsorship", () => expect(c.monetarySponsorship().value).toBeCloseTo(350, 2));
  it("inKindContributions", () => expect(c.inKindContributions().value).toBeCloseTo(1929, 2));
  it("totalProjectValue", () => expect(c.totalProjectValue().value).toBeCloseTo(2276.44, 2));
  it("coverage ≈ 95.5%", () => expect(c.coverage().value).toBeCloseTo(95.5, 1));
  it("partnerPerDollar ≈ 6.56", () => expect(c.partnerPerDollar().value).toBeCloseTo(6.56, 2));
  it("surplus", () => expect(c.surplus().value).toBeCloseTo(105.8, 2));
  it("costPerStudent w1", () => expect(c.costPerStudent("w1")!.value).toBeCloseTo(6.71, 2));
  it("costPerStudent w2", () => expect(c.costPerStudent("w2")!.value).toBeCloseTo(4.4, 2));
  it("costPerStudent with no attendance is null", () => expect(c.costPerStudent("cards")).toBeNull());
  it("partnerCount = 10 (Muse counted once; Workday now counts)", () => expect(c.partnerCount()).toBe(10));
});

describe("placeholder propagation", () => {
  it("no budget figure is SAMPLE any more", () => {
    for (const v of [c.totalExpenses(), c.teamFundedExpenses(), c.monetarySponsorship(), c.inKindContributions(),
      c.totalProjectValue(), c.coverage(), c.partnerPerDollar(), c.surplus(), c.costPerStudent("w1")!, c.costPerStudent("w2")!]) {
      expect(v.placeholder).toBe(false);
    }
  });
  it("sum ORs flags", () =>
    expect(c.sum([{ value: 1, placeholder: false }, { value: 2, placeholder: true }]).placeholder).toBe(true));
  it("variancePct ORs flags", () =>
    expect(c.variancePct({ value: 2, placeholder: false }, { value: 1, placeholder: true })).toEqual({ value: 100, placeholder: true }));
});

describe("results", () => {
  it("coverage row actual is computed, never typed", () => {
    const r = c.getGoalResults()[COVERAGE_RESULT_INDEX];
    expect(r.actual.value).toBeCloseTo(c.coverage().value, 6);
    expect(goalResults[COVERAGE_RESULT_INDEX].actual.value).toBe(0);
  });
  it("variance for accounts reached = +70%", () => {
    const r = c.getGoalResults()[0];
    expect(c.variancePct(r.actual, r.target).value).toBeCloseTo(70, 6);
    expect(c.goalStatus(r)).toBe("Exceeded");
  });
});

describe("if Workday went back to Planned", () => {
  it("totals exclude it", async () => {
    const { sponsors } = await import("@/data/project");
    const wd = sponsors.find(s => s.id === "workday")!;
    const prev = wd.status;
    wd.status = "Planned";
    try {
      expect(c.inKindContributions().value).toBeCloseTo(1529, 2);
      expect(c.totalProjectValue().value).toBeCloseTo(1876.44, 2);
      expect(c.coverage().value).toBeCloseTo(94.5, 1);
      expect(c.partnerPerDollar().value).toBeCloseTo(5.41, 2);
      expect(c.partnerCount()).toBe(9);
    } finally {
      wd.status = prev;
    }
  });
});

describe("schedule", () => {
  it("Budget Bites extension is +20 days (Oct 9 → Oct 29)", async () => {
    const { milestones } = await import("@/data/project");
    const bb = milestones.flatMap(m => m.activities).find(a => a.name === "Budget Bites Online Competition")!;
    expect(bb.plannedEnd).toBe("2026-10-09");
    expect(c.slipDays(bb)).toBe(20);
  });
  it("only Budget Bites slipped", async () => {
    const { milestones } = await import("@/data/project");
    const slipped = milestones.flatMap(m => m.activities).filter(a => c.slipDays(a) > 0).map(a => a.name);
    expect(slipped).toEqual(["Budget Bites Online Competition"]);
  });
  it("workshops and seminar are one-day events; Trick or Treat (2 days) is not", async () => {
    const { milestones } = await import("@/data/project");
    const oneDay = milestones.flatMap(m => m.activities).filter(c.isOneDay).map(a => a.name);
    expect(oneDay).toEqual(["Cooking Workshop #1", "Healthy Eating Seminar", "Cooking Workshop #2"]);
  });
});
