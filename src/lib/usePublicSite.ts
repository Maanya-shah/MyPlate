import { useCallback, useEffect, useState } from "react";
import { addDays, differenceInCalendarDays, formatISO, parseISO, startOfToday } from "date-fns";
import { STARTER_PANTRY, matchRecipe, type Recipe } from "@/data/publicSite";

/* Per-visitor state for the public site, kept in this browser only. */

const KEY = "myplate-public-v1";

export interface PantryItem { id: number; name: string; expires: string }
interface Saved {
  pantry: PantryItem[];
  mealsPlanned: number;
  moneySaved: number;
  itemsRescued: number;
}

const iso = (d: Date) => formatISO(d, { representation: "date" });
const starter = (): Saved => ({
  pantry: STARTER_PANTRY.map((p, i) => ({ id: i + 1, name: p.name, expires: iso(addDays(startOfToday(), p.daysLeft)) })),
  mealsPlanned: 0, moneySaved: 0, itemsRescued: 0,
});

function load(): Saved {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...starter(), ...JSON.parse(raw) } : starter();
  } catch {
    return starter();
  }
}

export const daysLeft = (p: PantryItem) => differenceInCalendarDays(parseISO(p.expires), startOfToday());

export function usePublicSite() {
  const [s, setS] = useState<Saved>(load);
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage unavailable */ }
  }, [s]);

  const generate = useCallback((text: string) => {
    if (!text.trim()) return;
    const r = matchRecipe(text);
    setQuery(text);
    setRecipe(r);
    setS(p => ({
      ...p,
      mealsPlanned: p.mealsPlanned + 1,
      moneySaved: Math.round((p.moneySaved + (r.takeoutCost - r.costPerServing) * r.servings) * 100) / 100,
    }));
  }, []);

  const addItem = useCallback((name: string, days: number) => {
    setS(p => ({ ...p, pantry: [...p.pantry, { id: Date.now(), name: name.trim(), expires: iso(addDays(startOfToday(), days)) }] }));
  }, []);

  const removeItem = useCallback((id: number) => {
    setS(p => ({ ...p, pantry: p.pantry.filter(x => x.id !== id) }));
  }, []);

  /** Turn an expiring item into a recipe and count it as rescued. */
  const rescueItem = useCallback((item: PantryItem) => {
    setS(p => ({ ...p, itemsRescued: p.itemsRescued + 1, pantry: p.pantry.filter(x => x.id !== item.id) }));
    generate(item.name);
  }, [generate]);

  const pantry = [...s.pantry].sort((a, b) => daysLeft(a) - daysLeft(b));

  return {
    pantry, recipe, query, setQuery,
    stats: { mealsPlanned: s.mealsPlanned, moneySaved: s.moneySaved, itemsRescued: s.itemsRescued },
    generate, addItem, removeItem, rescueItem,
  };
}

export type PublicSiteState = ReturnType<typeof usePublicSite>;
