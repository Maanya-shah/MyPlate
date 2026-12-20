import { useEffect } from "react";
import { Navigate, useParams } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { PageTitle } from "@/components/layout/PageTitle";
import { Footer } from "@/components/layout/Footer";
import { PublicHome } from "@/components/public/PublicHome";
import { RecipeGenerator } from "@/components/public/RecipeGenerator";
import { PantryTracker } from "@/components/public/PantryTracker";
import { PublicImpact } from "@/components/public/PublicImpact";
import { isPublicTab, PUBLIC_TABS } from "@/lib/publicTabs";
import { usePublicSite } from "@/lib/usePublicSite";

const TITLES = { home: "Welcome", recipes: "Recipe Generator", pantry: "Pantry Tracker", impact: "Our Impact" } as const;

export default function PublicSite() {
  const { tab } = useParams();
  // State lives here so the pantry's "Use it" can hand a recipe to the Recipes tab.
  const site = usePublicSite();
  useEffect(() => { window.scrollTo(0, 0); }, [tab]);

  if (!isPublicTab(tab)) return <Navigate to="/public/home" replace />;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header activeTab={tab} />
      <PageTitle
        title={TITLES[tab]}
        crumb={PUBLIC_TABS.find(t => t.id === tab)!.label}
        right={<p className="text-sm text-muted-foreground">Healthy eating on a student budget</p>}
      />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 lg:px-6">
        {tab === "home" && <PublicHome stats={site.stats} />}
        {tab === "recipes" && <RecipeGenerator site={site} />}
        {tab === "pantry" && <PantryTracker site={site} />}
        {tab === "impact" && <PublicImpact />}
      </main>
      <Footer showReset={false} />
    </div>
  );
}
