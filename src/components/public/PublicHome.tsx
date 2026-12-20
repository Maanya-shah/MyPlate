import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, ChefHat, Clock } from "lucide-react";
import type { PublicSiteState } from "@/lib/usePublicSite";
import { fmtCurrency } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/layout/Logo";

const ACTIONS = [
  { to: "/public/recipes", icon: ChefHat, label: "Recipe Generator", desc: "Type the ingredients you have and get a budget meal." },
  { to: "/public/pantry", icon: Clock, label: "Pantry Tracker", desc: "See what's expiring soon so nothing goes to waste." },
  { to: "/public/impact", icon: BarChart3, label: "Our Impact", desc: "What MyPlate has done for students this fall." },
];

export function PublicHome({ stats }: { stats: PublicSiteState["stats"] }) {
  return (
    <div className="space-y-6">
      {/* Hero */}
      <section className="grid items-center gap-8 rounded-lg border bg-card p-6 shadow-sm sm:p-10 md:grid-cols-[1fr_auto]">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Eat well · Live well · Do well</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Eat well. Spend less.<br /><span className="text-primary">Waste nothing.</span>
          </h2>
          <p className="mt-2 text-sm font-medium italic text-muted-foreground">Fueling the future, one meal at a time.</p>
          <p className="mt-4 text-muted-foreground">
            Turn what's in your kitchen into a budget-friendly meal, and keep track of food before it goes to waste.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link to="/public/recipes">Generate a recipe <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
            <Button asChild size="lg" variant="outline"><Link to="/public/pantry">Check my pantry</Link></Button>
          </div>
        </div>
        <LogoMark size={180} variant="light" className="mx-auto hidden md:block" />
      </section>

      {/* Personal stats (this browser) */}
      <section className="rounded-lg border bg-card shadow-sm">
        <div className="border-b px-5 py-4">
          <h2 className="text-base font-semibold">Your progress</h2>
          <p className="text-sm text-muted-foreground">Tracked on this device as you use the recipe generator and pantry.</p>
        </div>
        <div className="grid grid-cols-1 divide-y sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <Stat label="Meals planned" value={String(stats.mealsPlanned)} />
          <Stat label="Est. saved vs. takeout" value={fmtCurrency(stats.moneySaved)} />
          <Stat label="Items rescued from waste" value={String(stats.itemsRescued)} />
        </div>
      </section>

      {/* Actions */}
      <div className="grid gap-4 sm:grid-cols-3">
        {ACTIONS.map(({ to, icon: Icon, label, desc }) => (
          <Link key={to} to={to} className="group rounded-lg border bg-card p-5 shadow-sm transition-colors hover:border-primary/40 hover:bg-secondary/40">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-secondary text-primary"><Icon className="h-5 w-5" /></span>
            <p className="mt-3 font-semibold">{label}</p>
            <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
            <p className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">Open <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" /></p>
          </Link>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-5 py-4">
      <p className="text-3xl font-bold tabular-nums text-primary">{value}</p>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
