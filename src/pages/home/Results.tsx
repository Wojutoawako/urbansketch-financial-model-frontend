import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export function Results() {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-zinc-100 mb-1">Результаты расчёта</h2>
          <p className="text-sm text-zinc-400">Экономика выбранной концепции за весь срок проекта</p>
        </div>
        <div className="text-xs text-emerald-400 bg-emerald-950/30 px-3 py-1 rounded-full border border-emerald-900/50 flex items-center gap-2">
          <CheckCircle2 className="w-3 h-3" /> Расчёт выполнен
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-6">
            <div className="text-sm text-zinc-400 mb-2">Общие затраты</div>
            <div className="text-2xl font-bold text-zinc-100 mb-2">150,0 млн ₽</div>
            <div className="text-xs text-zinc-500">Строительство, земля и прочие расходы</div>
          </CardContent>
        </Card>
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-6">
            <div className="text-sm text-zinc-400 mb-2">Потенциальная выручка</div>
            <div className="text-2xl font-bold text-zinc-100 mb-2">250,0 млн ₽</div>
            <div className="text-xs text-zinc-500">Продажа всех площадей и парковок</div>
          </CardContent>
        </Card>
        <Card className="bg-[#3a2518] border-[#4a3020]">
          <CardContent className="p-6">
            <div className="text-sm text-orange-200/70 mb-2">Прибыль проекта</div>
            <div className="text-2xl font-bold text-zinc-100 mb-2">100,0 млн ₽</div>
            <div className="text-xs text-orange-200/50">Выручка за вычетом всех затрат</div>
          </CardContent>
        </Card>
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-6">
            <div className="text-sm text-zinc-400 mb-2">ROI</div>
            <div className="text-2xl font-bold text-zinc-100 mb-2">66,67%</div>
            <div className="text-xs text-zinc-500">Прибыль / общие затраты</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Денежный поток Chart */}
        <Card className="lg:col-span-2 bg-zinc-950 border-zinc-800">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg text-zinc-200">Денежный поток</CardTitle>
            <div className="text-xs text-zinc-400 bg-zinc-900 px-2 py-1 rounded">3 года</div>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="text-xs text-zinc-500 mb-6">млн ₽ · по годам реализации</div>

            {/* Mock Chart Area */}
            <div className="relative h-64 border-l border-b border-zinc-800 ml-8 mb-6">
              {/* Y-axis labels */}
              <div className="absolute -left-10 top-0 bottom-0 flex flex-col justify-between text-xs text-zinc-500">
                <span>300</span>
                <span>200</span>
                <span>100</span>
                <span>0</span>
                <span>-100</span>
                <span>-200</span>
              </div>

              {/* Zero line */}
              <div className="absolute top-[66%] left-0 right-0 border-t border-zinc-700 border-dashed"></div>

              {/* Bars */}
              <div className="absolute inset-0 flex justify-around items-end px-8 pb-[34%]">
                {/* Year 1 */}
                <div className="flex flex-col items-center gap-1 w-12 relative">
                   <div className="w-full bg-zinc-600/50 h-24 absolute bottom-0 rounded-t-sm"></div>
                   <div className="text-xs text-zinc-500 absolute -bottom-6">Год 1</div>
                </div>
                {/* Year 2 */}
                <div className="flex flex-col items-center gap-1 w-12 relative">
                   <div className="w-full bg-zinc-600/50 h-8 absolute bottom-0 rounded-t-sm"></div>
                   <div className="w-full bg-orange-500 h-12 absolute bottom-10 rounded-t-sm"></div>
                   <div className="text-xs text-zinc-500 absolute -bottom-6">Год 2</div>
                </div>
                {/* Year 3 */}
                <div className="flex flex-col items-center gap-1 w-12 relative">
                   <div className="w-full bg-orange-500 h-48 absolute bottom-0 rounded-t-sm"></div>
                   <div className="text-xs text-zinc-500 absolute -bottom-6">Год 3</div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6 text-xs text-zinc-400 px-4">
              <div className="flex items-center gap-2"><div className="w-3 h-3 bg-orange-500 rounded-sm"></div> Поступления</div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 bg-zinc-600/50 rounded-sm"></div> Затраты</div>
              <div className="flex items-center gap-2"><div className="w-4 h-px bg-emerald-500"></div> Накопленный поток</div>
            </div>
          </CardContent>
          <div className="border-t border-zinc-800 px-6 py-4 flex justify-between text-sm mt-4">
            <span className="text-zinc-400">Максимальный кассовый разрыв</span>
            <span className="text-zinc-100 font-medium">100,0 млн ₽</span>
          </div>
        </Card>

        {/* Структура затрат */}
        <Card className="bg-zinc-950 border-zinc-800">
          <CardHeader>
            <CardTitle className="text-lg text-zinc-200">Структура затрат</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {[
              { label: "Жилое строительство", value: "100,0 млн ₽", width: "100%", color: "bg-orange-500" },
              { label: "Коммерция", value: "16,0 млн ₽", width: "16%", color: "bg-orange-500" },
              { label: "Парковки", value: "10,0 млн ₽", width: "10%", color: "bg-orange-500" },
              { label: "Земельный участок", value: "12,0 млн ₽", width: "12%", color: "bg-orange-500" },
              { label: "Прочие расходы", value: "12,0 млн ₽", width: "12%", color: "bg-orange-500" },
            ].map((item, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-300">{item.label}</span>
                  <span className="text-zinc-100 font-medium">{item.value}</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full`} style={{ width: item.width }}></div>
                </div>
              </div>
            ))}

            <div className="pt-4 border-t border-zinc-800 flex justify-between text-sm font-medium mt-6">
              <span className="text-zinc-300">Всего</span>
              <span className="text-zinc-100">150,0 млн ₽</span>
            </div>
            <div className="pt-4 border-t border-zinc-800 flex justify-between text-sm">
              <span className="text-zinc-400">Рентабельность продаж</span>
              <span className="text-zinc-100 font-medium">40,00%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Потоки по периодам - simplified version */}
      <Card className="bg-zinc-950 border-zinc-800">
        <CardHeader>
          <CardTitle className="text-lg text-zinc-200">Потоки по периодам</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="w-full text-sm">
              <div className="grid grid-cols-5 py-3 border-b border-zinc-800 text-zinc-500 font-medium text-right">
                <div className="text-left">Период</div>
                <div>Затраты</div>
                <div>Поступления</div>
                <div>Чистый поток</div>
                <div>Накопленный</div>
              </div>
              {[
                { p: "Год 1", c: "90,0", r: "0,0", n: "-90,0", a: "-90,0" },
                { p: "Год 2", c: "60,0", r: "50,0", n: "-10,0", a: "-100,0" },
                { p: "Год 3", c: "0,0", r: "200,0", n: "+200,0", a: "+100,0" },
                { p: "Итого", c: "150,0", r: "250,0", n: "+100,0", a: "+100,0", isBold: true },
              ].map((row, i) => (
                <div key={i} className={`grid grid-cols-5 py-3 border-b border-zinc-800/50 text-right ${row.isBold ? 'font-bold text-zinc-100 bg-zinc-900/30' : 'text-zinc-300'}`}>
                  <div className="text-left">{row.p}</div>
                  <div>{row.c}</div>
                  <div>{row.r}</div>
                  <div className={row.n.includes('+') ? 'text-emerald-400' : ''}>{row.n}</div>
                  <div className={row.a.includes('+') ? 'text-emerald-400' : ''}>{row.a}</div>
                </div>
              ))}
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
