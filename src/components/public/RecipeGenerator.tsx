import { ChefHat } from "lucide-react";
import { RECIPE_SUGGESTIONS } from "@/data/publicSite";
import type { PublicSiteState } from "@/lib/usePublicSite";
import { fmtCurrency } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SectionCard } from "@/components/shared/SectionCard";

export function RecipeGenerator({ site }: { site: PublicSiteState }) {
  const { query, setQuery, generate, recipe } = site;
  return (
    <SectionCard title="Pantry-to-Plate" description="Type what you've got in the kitchen and we'll match it to a budget-friendly meal.">
      <div className="grid gap-8 md:grid-cols-2">
        <form onSubmit={e => { e.preventDefault(); generate(query); }}>
          <Label htmlFor="ingredients">Your ingredients</Label>
          <div className="mt-1.5 flex gap-2">
            <Input id="ingredients" value={query} onChange={e => setQuery(e.target.value)} placeholder="e.g. rice, beans, garlic" />
            <Button type="submit" disabled={!query.trim()}>Find recipe</Button>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            Try:
            {RECIPE_SUGGESTIONS.map(s => (
              <button key={s} type="button" onClick={() => generate(s)}
                className="rounded-full border bg-secondary px-2.5 py-1 font-medium text-secondary-foreground hover:border-primary/40">
                {s}
              </button>
            ))}
          </div>
        </form>

        <div aria-live="polite">
          {!recipe ? (
            <div className="flex h-full min-h-[200px] flex-col items-center justify-center gap-2 rounded-lg border border-dashed text-sm text-muted-foreground">
              <ChefHat className="h-6 w-6" />
              Your recipe will appear here
            </div>
          ) : (
            <article className="overflow-hidden rounded-lg border border-l-4 border-l-primary">
              <div className="px-5 py-4">
                <h3 className="text-lg font-bold">{recipe.title}</h3>
                <p className="mt-0.5 text-sm text-muted-foreground">{recipe.time} · serves {recipe.servings}</p>
              </div>
              <div className="border-t px-5 py-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Ingredients</p>
                <ul className="list-inside list-disc space-y-1 text-sm">{recipe.ingredients.map(i => <li key={i}>{i}</li>)}</ul>
              </div>
              <div className="border-t px-5 py-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Steps</p>
                <ol className="list-inside list-decimal space-y-1.5 text-sm">{recipe.steps.map(s => <li key={s}>{s}</li>)}</ol>
              </div>
              <div className="flex items-center justify-between border-t bg-secondary/60 px-5 py-3">
                <span className="text-lg font-bold tabular-nums text-primary">{fmtCurrency(recipe.costPerServing)}<span className="text-sm font-medium text-muted-foreground"> / serving</span></span>
                <span className="text-sm tabular-nums text-muted-foreground">vs. <span className="line-through">{fmtCurrency(recipe.takeoutCost)}</span> takeout</span>
              </div>
            </article>
          )}
        </div>
      </div>
    </SectionCard>
  );
}
