import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trophy, ArrowUpRight, SlidersHorizontal, ArrowRight, Lightbulb } from "lucide-react";

export function Comparison() {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-zinc-100 mb-1">Сравнение концепций</h2>
          <p className="text-sm text-zinc-400">Два варианта одного участка со своими параметрами</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-zinc-400">Критерий</span>
          <Select defaultValue="profit">
            <SelectTrigger className="w-[140px] bg-zinc-900 border-zinc-800 text-zinc-100">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="profit">Прибыль</SelectItem>
              <SelectItem value="roi">ROI</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Card className="bg-zinc-950 border-zinc-800 overflow-hidden">
        <div className="grid grid-cols-[2fr_1fr_1fr] p-4 border-b border-zinc-800 text-sm">
          <div className="text-zinc-500 font-medium">Показатель</div>
          <div>
            <div className="text-xs text-zinc-500 mb-1">КОНЦЕПЦИЯ 01</div>
            <div className="font-semibold text-zinc-200 mb-2">Жилой квартал</div>
            <div className="inline-flex text-xs bg-zinc-800 text-zinc-400 px-2 py-1 rounded">Контрольный пример</div>
          </div>
          <div>
            <div className="text-xs text-zinc-500 mb-1">КОНЦЕПЦИЯ 02</div>
            <div className="font-semibold text-zinc-200 mb-2">Коммерческий фронт</div>
            <div className="inline-flex items-center gap-1 text-xs bg-orange-950/40 text-orange-400 px-2 py-1 rounded border border-orange-900/50">
              <Trophy className="w-3 h-3" /> Лидер · Прибыль
            </div>
          </div>
        </div>

        <div className="text-sm">
          {[
            { label: "Продаваемая жилая площадь, м²", v1: "1 000", v2: "900" },
            { label: "Продаваемая коммерческая площадь, м²", v1: "200", v2: "400" },
            { label: "Машино-места, шт.", v1: "20", v2: "24" },
            { label: "Общие затраты", v1: "150,0 млн ₽", v2: "158,0 млн ₽" },
            { label: "Потенциальная выручка", v1: "250,0 млн ₽", v2: "264,0 млн ₽" },
          ].map((row, i) => (
             <div key={i} className="grid grid-cols-[2fr_1fr_1fr] p-4 border-b border-zinc-800/50 text-zinc-300 hover:bg-zinc-900/30 transition-colors">
              <div>{row.label}</div>
              <div>{row.v1}</div>
              <div>{row.v2}</div>
            </div>
          ))}

          {/* Highlighted Profit Row */}
          <div className="grid grid-cols-[2fr_1fr_1fr] p-4 border-b border-zinc-800/50 bg-[#3a2518] font-medium">
            <div className="text-zinc-100">Прибыль проекта</div>
            <div className="text-zinc-100">100,0 млн ₽</div>
            <div className="text-orange-400">106,0 млн ₽</div>
          </div>

          {[
            { label: "ROI", v1: "66,67%", v2: "67,09%" },
            { label: "Рентабельность продаж", v1: "40,00%", v2: "40,15%" },
            { label: "Максимальный кассовый разрыв", v1: "100,0 млн ₽", v2: "105,2 млн ₽" },
          ].map((row, i) => (
             <div key={i} className="grid grid-cols-[2fr_1fr_1fr] p-4 border-b border-zinc-800/50 text-zinc-300 hover:bg-zinc-900/30 transition-colors">
              <div>{row.label}</div>
              <div>{row.v1}</div>
              <div>{row.v2}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-[2fr_1fr_1fr] p-4 bg-zinc-900/50 items-center">
          <div className="font-medium text-zinc-200">Перейти к модели</div>
          <div>
            <Button variant="outline" className="w-full bg-zinc-950 border-zinc-700 text-zinc-300 gap-2">
              Открыть концепцию 01 <ArrowUpRight className="w-4 h-4" />
            </Button>
          </div>
          <div>
            <Button className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700 gap-2">
              Открыть концепцию 02 <ArrowUpRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>

      <div className="bg-[#3a2518] border border-[#4a3020] p-5 rounded-lg flex gap-4 items-start">
        <Lightbulb className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
        <div>
          <div className="font-medium text-zinc-100 text-sm mb-1">Концепция 02 · Коммерческий фронт даёт на 6,0 млн ₽ больше прибыли.</div>
          <div className="text-sm text-zinc-400">Лидер определяется только по выбранному критерию. Проверяйте также затраты и график поступлений.</div>
        </div>
      </div>

      <div className="flex justify-between items-center pt-8 border-t border-zinc-800">
        <div className="flex items-center gap-2 text-sm text-zinc-400">
          <SlidersHorizontal className="w-4 h-4" /> У каждой концепции свои ТЭП, цены и распределение потоков
        </div>
        <Button variant="outline" className="bg-zinc-900 border-zinc-700 text-zinc-200 gap-2">
          К текущей модели <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
