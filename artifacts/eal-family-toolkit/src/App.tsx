import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BookOpen, Home as HomeIcon, Gamepad2, Languages, Globe } from "lucide-react";
import Home from "@/pages/Home";
import Resources from "@/pages/Resources";
import Activities from "@/pages/Activities";
import Translation from "@/pages/Translation";
import type { Language } from "@/data/content";

const queryClient = new QueryClient();

type Tab = "Home" | "Resources" | "Activities" | "Translation";

const tabs: Array<{ id: Tab; label: string; icon: typeof HomeIcon }> = [
  { id: "Home", label: "Home", icon: HomeIcon },
  { id: "Resources", label: "Resources", icon: BookOpen },
  { id: "Activities", label: "Activities", icon: Gamepad2 },
  { id: "Translation", label: "Translation", icon: Languages },
];

function AppContent() {
  const [activeTab, setActiveTab] = useState<Tab>("Home");
  const [homeLanguage, setHomeLanguage] = useState<Language>("Chinese");

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 bg-card/95 backdrop-blur border-b border-card-border shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-extrabold text-foreground leading-tight text-base">EAL Family Toolkit</h1>
                <p className="text-xs text-muted-foreground">Supporting English at home</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-muted-foreground shrink-0" />
              <label className="text-xs font-semibold text-muted-foreground whitespace-nowrap">Home language:</label>
              <select
                data-testid="select-language"
                value={homeLanguage}
                onChange={(e) => setHomeLanguage(e.target.value as Language)}
                className="rounded-xl border border-input bg-card px-2.5 py-1.5 text-sm font-semibold outline-none focus:ring-2 focus:ring-ring/40 transition cursor-pointer"
              >
                <option value="Chinese">Chinese (中文)</option>
                <option value="Korean">Korean (한국어)</option>
                <option value="English">English</option>
              </select>
            </div>
          </div>

          <nav className="flex gap-1 mt-3" aria-label="Main navigation">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                data-testid={`tab-${id.toLowerCase()}`}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{label}</span>
                <span className="sm:hidden">{label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        {activeTab === "Home" && <Home onNavigate={(tab) => setActiveTab(tab as Tab)} />}
        {activeTab === "Resources" && <Resources />}
        {activeTab === "Activities" && <Activities />}
        {activeTab === "Translation" && <Translation language={homeLanguage} />}
      </main>

      <footer className="border-t border-card-border bg-card/50 mt-12">
        <div className="max-w-5xl mx-auto px-4 py-4 text-center text-xs text-muted-foreground">
          EAL Family Toolkit — Supporting multilingual learners and their families
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppContent />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
