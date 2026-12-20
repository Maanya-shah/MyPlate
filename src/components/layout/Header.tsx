import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { TABS } from "@/lib/tabs";
import { PUBLIC_TABS } from "@/lib/publicTabs";
import { Logo } from "./Logo";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

/** Shared header. Shows admin tabs on /admin/* and public-site tabs on /public/*. */
export function Header({ activeTab }: { activeTab?: string }) {
  const { pathname } = useLocation();
  const isPublic = pathname.startsWith("/public");
  const tabs: readonly { id: string; label: string }[] = isPublic ? PUBLIC_TABS : TABS;
  const base = isPublic ? "/public" : "/admin";
  const current = tabs.find(t => t.id === activeTab);

  return (
    <header className="bg-header text-header-foreground shadow-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 lg:px-6">
        <Link to={isPublic ? "/public/home" : "/admin/overview"} className="flex shrink-0 items-center gap-3">
          <Logo />
          <div className="hidden leading-tight sm:block">
            <p className="text-lg font-bold tracking-tight">MyPlate</p>
            <p className="text-[11px] text-white/70">{isPublic ? "Eat well · Spend less · Waste nothing" : "DECA Community Awareness Project"}</p>
          </div>
        </Link>

        {/* Desktop tabs */}
        <nav className="hidden h-full items-stretch lg:flex" aria-label={isPublic ? "Site sections" : "Dashboard tabs"}>
          {tabs.map(t => (
            <NavLink
              key={t.id}
              to={`${base}/${t.id}`}
              className={cn(
                "relative flex items-center whitespace-nowrap px-3 text-sm font-medium transition-colors xl:px-4",
                t.id === activeTab
                  ? "text-white after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-white"
                  : "text-white/70 hover:text-white",
              )}
            >
              {t.label}
            </NavLink>
          ))}
        </nav>
        {/* Mobile tabs */}
        <div className="lg:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 rounded-md bg-white/10 px-3 py-1.5 text-sm font-medium hover:bg-white/20">
              {current?.label ?? "Menu"} <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {tabs.map(t => (
                <DropdownMenuItem key={t.id} asChild>
                  <Link to={`${base}/${t.id}`} className={cn(t.id === activeTab && "font-semibold text-primary")}>{t.label}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Admin | Public toggle */}
        <div className="ml-auto flex shrink-0 rounded-md border border-white/25 p-0.5 text-xs font-medium sm:text-sm" role="group" aria-label="Switch view">
          <Link
            to="/admin/overview"
            className={cn("rounded px-2.5 py-1 transition-colors", !isPublic ? "bg-white text-primary" : "text-white hover:bg-white/10")}
            aria-current={!isPublic ? "page" : undefined}
          >
            Admin<span className="hidden sm:inline"> Dashboard</span>
          </Link>
          <Link
            to="/public/home"
            className={cn("rounded px-2.5 py-1 transition-colors", isPublic ? "bg-white text-primary" : "text-white hover:bg-white/10")}
            aria-current={isPublic ? "page" : undefined}
          >
            Public<span className="hidden sm:inline"> Site</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
