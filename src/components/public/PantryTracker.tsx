import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertTriangle, ChevronRight, Plus, X } from "lucide-react";
import { URGENT_DAYS } from "@/data/publicSite";
import { daysLeft, type PublicSiteState } from "@/lib/usePublicSite";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SectionCard } from "@/components/shared/SectionCard";
import { StatusBadge } from "@/components/shared/StatusBadge";

const label = (d: number) => (d < 0 ? `Expired ${-d}d ago` : d === 0 ? "Expires today" : `${d}d left`);

export function PantryTracker({ site }: { site: PublicSiteState }) {
  const { pantry, addItem, removeItem, rescueItem } = site;
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [days, setDays] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || days === "") return;
    addItem(name, Number(days));
    setName(""); setDays("");
  };

  return (
    <SectionCard title="Use It Before You Lose It" description={`Add what's in your fridge. Anything with ${URGENT_DAYS} days or less is flagged so you can cook it first.`} className="max-w-3xl">
      <form onSubmit={submit} className="mb-5 flex gap-2">
        <Input aria-label="Item" value={name} onChange={e => setName(e.target.value)} placeholder="Item" />
        <Input aria-label="Days until it expires" inputMode="numeric" value={days} onChange={e => setDays(e.target.value.replace(/[^0-9]/g, ""))} placeholder="Days left" className="w-28" />
        <Button type="submit" size="icon" aria-label="Add item" disabled={!name.trim() || days === ""}><Plus className="h-4 w-4" /></Button>
      </form>

      {pantry.length === 0 ? (
        <p className="rounded-lg border border-dashed py-10 text-center text-sm text-muted-foreground">Your pantry is empty. Add an item above.</p>
      ) : (
        <ul className="divide-y overflow-hidden rounded-lg border">
          {pantry.map(item => {
            const d = daysLeft(item);
            const urgent = d <= URGENT_DAYS;
            return (
              <li key={item.id} className={`flex items-center justify-between gap-3 px-4 py-3 ${urgent ? "border-l-4 border-l-danger bg-danger/5" : "border-l-4 border-l-transparent"}`}>
                <span className="flex min-w-0 items-center gap-2 text-sm font-medium">
                  {urgent && <AlertTriangle className="h-4 w-4 shrink-0 text-danger" aria-hidden />}
                  <span className="truncate">{item.name}</span>
                </span>
                <span className="flex shrink-0 items-center gap-3">
                  <StatusBadge status={label(d)} tone={urgent ? "danger" : "muted"} />
                  {urgent && (
                    <button onClick={() => { rescueItem(item); navigate("/public/recipes"); }}
                      className="inline-flex items-center text-sm font-medium text-primary hover:underline">
                      Use it <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <button onClick={() => removeItem(item.id)} aria-label={`Remove ${item.name}`} className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground">
                    <X className="h-4 w-4" />
                  </button>
                </span>
              </li>
            );
          })}
        </ul>
      )}
      <p className="mt-3 text-xs text-muted-foreground">Saved on this device only.</p>
    </SectionCard>
  );
}
