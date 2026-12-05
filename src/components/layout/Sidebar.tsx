import { Building2, Layers, SlidersHorizontal, LineChart, Columns } from "lucide-react";
import { cn } from "@/lib/utils";
import { createContext, useContext, useState } from "react";
import { InitialData } from "@/pages/home/InitialData";
import { FinancialParams } from "@/pages/home/FinancialParams";
import { Results } from "@/pages/home/Results";
import { Comparison } from "@/pages/home/Comparison";
import "@/index.css";
import { Header } from "./Header";

const navItems = [
  { id: "initial", label: "Исходные данные", icon: Layers, step: "01" },
  { id: "params", label: "Параметры", icon: SlidersHorizontal, step: "02" },
  { id: "results", label: "Результаты", icon: LineChart, step: "03" },
  { id: "comparison", label: "Сравнение", icon: Columns, step: "04" },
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
    <div className="flex h-screen w-full overflow-hidden bg-zinc-950 text-zinc-50 font-sans">
      {/* Боковая панель */}
      <aside className="w-64 shrink-0 border-r border-zinc-800 bg-zinc-950 flex flex-col h-full">
        <div className="p-6 flex items-center gap-3 border-b border-zinc-800 shrink-0">
          <div className="bg-zinc-800 p-2 rounded-lg">
            <Building2 className="w-5 h-5 text-zinc-400" />
          </div>
          <div>
            <h2 className="font-semibold text-sm text-zinc-100">ЖК «Речной квартал»</h2>
            <p className="text-xs text-zinc-500">Учебный проект</p>
          </div>
        </div>

        {/* The nav container handles its own scrolling if items overflow */}
        <div className="px-4 py-6 flex-1 overflow-y-auto">
          <div className="text-xs font-semibold text-zinc-500 mb-4 px-2 tracking-wider">
            ФИНАНСОВАЯ МОДЕЛЬ
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2.5 rounded-md text-sm transition-colors",
                    isActive
                      ? "bg-orange-950/40 text-orange-500 font-medium"
                      : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={cn("w-4 h-4", isActive ? "text-orange-500" : "text-zinc-500")} />
                    <span>{item.label}</span>
                  </div>
                  <span className="text-xs text-zinc-600">{item.step}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-6 border-t border-zinc-800 text-xs text-zinc-500 space-y-4 shrink-0">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4" />
            <span>2 концепции проекта</span>
          </div>
          <div className="flex items-center gap-2">
            <LineChart className="w-4 h-4" />
            <span>Горизонт — 3 года</span>
          </div>
          <div className="pt-2">
            Оценка на стадии<br/>концепции
          </div>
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

        {/* Footer */}
        <footer className="px-8 py-4 border-t border-zinc-800 flex justify-between text-xs text-zinc-500 bg-zinc-950 shrink-0">
          <span>Предварительная оценка · без налогов и кредитного финансирования</span>
          <span>Данные учебные</span>
        </footer>
      </div>
    </div>
  );
}
