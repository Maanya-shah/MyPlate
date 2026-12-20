import { useEffect } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { PageTitle } from "@/components/layout/PageTitle";
import { PlaceholderBanner } from "@/components/layout/PlaceholderBanner";
import { Footer } from "@/components/layout/Footer";
import { OverviewTab } from "@/components/tabs/OverviewTab";
import { ScheduleTab } from "@/components/tabs/ScheduleTab";
import { BudgetTab } from "@/components/tabs/BudgetTab";
import { QualityTab } from "@/components/tabs/QualityTab";
import { IssuesTasksTab } from "@/components/tabs/IssuesTasksTab";
import { ResultsTab } from "@/components/tabs/ResultsTab";
import { isTab, type TabId } from "@/lib/tabs";
import { useShot } from "@/lib/shot";

const views: Record<TabId, () => JSX.Element> = {
  overview: OverviewTab,
  schedule: ScheduleTab,
  budget: BudgetTab,
  quality: QualityTab,
  issues: IssuesTasksTab,
  results: ResultsTab,
};

export default function AdminDashboard() {
  const { tab } = useParams();
  const shot = useShot();
  const navigate = useNavigate();

  // Esc leaves screenshot mode.
  useEffect(() => {
    if (!shot) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") navigate(`/admin/${tab}`); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shot, tab, navigate]);

  useEffect(() => { window.scrollTo(0, 0); }, [tab]);

  if (!isTab(tab)) return <Navigate to="/admin/overview" replace />;
  const View = views[tab];

  if (shot) {
    return (
      <div className="min-h-screen bg-white">
        <main className="mx-auto max-w-7xl px-4 py-6 lg:px-6"><View /></main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header activeTab={tab} />
      <PageTitle title="Project Management Dashboard" crumb="Admin" />
      <PlaceholderBanner />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 lg:px-6"><View /></main>
      <Footer />
    </div>
  );
}
