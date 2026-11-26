import { Download, Save, User } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  title: string;
  subtitle: string;
  breadcrumbs: string[];
}

export function Header({ title, subtitle, breadcrumbs }: HeaderProps) {
  return (
    <header className="border-b border-zinc-800 bg-zinc-950 sticky top-0 z-10">
      <div className="flex items-center justify-between px-8 py-3 border-b border-zinc-800/50">
        <div className="flex items-center gap-2 text-sm text-zinc-500">
          {breadcrumbs.map((crumb, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className={idx === breadcrumbs.length - 1 ? "text-zinc-300" : ""}>{crumb}</span>
              {idx < breadcrumbs.length - 1 && <span>/</span>}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" className="border-zinc-700 text-zinc-300 bg-transparent">
            Интерактивный макет
          </Button>
          <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-sm font-medium">
            АК
          </div>
        </div>
      </div>

      <div className="px-8 py-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100 mb-1">{title}</h1>
          <p className="text-sm text-zinc-400">{subtitle}</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-zinc-700 text-zinc-300 bg-transparent gap-2">
            <Download className="w-4 h-4" /> Экспорт CSV
          </Button>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white gap-2">
            <Save className="w-4 h-4" /> Сохранить
          </Button>
        </div>
      </div>
    </header>
  );
}