import { Building2, FileTextIcon, ChartColumn, ChartPie, Scale } from "lucide-react";
import { cn } from "@/lib/utils";
import { createContext, useContext, useState } from "react";
import { InitialData } from "@/pages/home/InitialData";
import { FinancialParams } from "@/pages/home/FinancialParams";
import { Results } from "@/pages/home/Results";
import { Comparison } from "@/pages/home/Comparison";
import "@/index.css";
import { Header } from "./Header";
import { Button } from "../ui/button";

const navItems = [
  { id: "initial", label: "Исходные данные", icon: FileTextIcon },
  { id: "params", label: "Параметры", icon: ChartColumn },
  { id: "results", label: "Результаты", icon: ChartPie },
  { id: "comparison", label: "Сравнение", icon: Scale },
];

interface ActiveTab {
	activeTab: string
	switchTab: (to: string) => void
}

const ActiveTabContext = createContext<ActiveTab | undefined>(undefined)

export function useActiveTab() {
	return useContext(ActiveTabContext)
}

export function Sidebar() {
  const [activeTab, setActiveTab] = useState("initial");

  const getPageContent = () => {
    switch (activeTab) {
      case "initial":
        return {
          title: "Финансовая модель",
          subtitle: "От параметров застройки к инвестиционному решению",
          breadcrumbs: ["Проекты", "Речной квартал", "Экономика"],
          component: <InitialData />,
        };
      case "params":
        return {
          title: "Финансовая модель",
          subtitle: "От параметров застройки к инвестиционному решению",
          breadcrumbs: ["Проекты", "Речной квартал", "Экономика"],
          component: <FinancialParams />,
        };
      case "results":
        return {
          title: "Финансовая модель",
          subtitle: "От параметров застройки к инвестиционному решению",
          breadcrumbs: ["Проекты", "Речной квартал", "Экономика"],
          component: <Results />,
        };
      case "comparison":
        return {
          title: "Сравнение концепций",
          subtitle: "Два варианта одного участка со своими параметрами",
          breadcrumbs: ["Проекты", "Речной квартал", "Сравнение"],
          component: <Comparison />,
        };
      default:
        return {
          title: "Финансовая модель",
          subtitle: "От параметров застройки к инвестиционному решению",
          breadcrumbs: ["Проекты", "Речной квартал", "Экономика"],
          component: <InitialData />,
        };
    }
  };

  const pageInfo = getPageContent();

  return (
    <div className="flex h-screen w-full overflow-hidden">
      {/* Боковая панель */}
      <aside className="w-64 shrink-0 border-r border-sidebar-border bg-sidebar flex flex-col h-full">
        <div className="p-6 flex items-center gap-3 border-b border-border shrink-0">
          <div className="bg-popover p-2 rounded-lg">
            <Building2 className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-sm text-primary">ЖК «Речной квартал»</h2>
            <p className="text-xs text-muted">Учебный проект</p>
          </div>
        </div>

        {/* The nav container handles its own scrolling if items overflow */}
        <div className="px-4 py-6 flex-1 overflow-y-auto">
          <div className="text-xs font-semibold text-muted mb-4 px-2 tracking-wider">
            ФИНАНСОВАЯ МОДЕЛЬ
          </div>
          <nav className="space-y-1 flex flex-col">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <Button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
									variant={"ghost"}
                  className={cn(
                    "group w-full flex items-center gap-3 justify-start px-3 py-2.5 rounded-md text-sm transition-all",
                    isActive
                      ? "bg-accent/10 text-accent font-medium border-l-9 border-accent pointer-events-none"
                      : "text-primary hover:text-secondary"
                  )}
                >
									<Icon className={cn("w-4 h-4", isActive ? "text-accent" : "text-muted group-hover:text-secondary")} />
									<span>{item.label}</span>
                </Button>
              );
            })}
          </nav>
        </div>
      </aside>

			{/* Основной контент */}
      <div className="flex flex-col h-full w-full">
      	{/* Header */}
        <div className="shrink-0">
           <Header
            title={pageInfo.title}
            subtitle={pageInfo.subtitle}
            breadcrumbs={pageInfo.breadcrumbs}
          />
        </div>

				{/* Content */}
        <main className="scrollbar-thumb-white scrollbar-track-transparent overflow-y-auto">
					<ActiveTabContext value={ ({activeTab: activeTab, switchTab: setActiveTab}) }>
          	{pageInfo.component}
					</ActiveTabContext>
        </main>
      </div>
    </div>
  );
}
