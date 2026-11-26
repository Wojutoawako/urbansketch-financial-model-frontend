import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, ArrowLeft, Building2, Store, Car, CheckCircle2 } from "lucide-react";

export function FinancialParams() {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-zinc-100 mb-1">Финансовые параметры</h2>
          <p className="text-sm text-zinc-400">Стоимость, цены продажи и график реализации</p>
        </div>
        <div className="text-xs text-zinc-400 bg-zinc-900 px-3 py-1 rounded-full border border-zinc-800">
          Рубли · текущие цены
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Строительство и продажа */}
          <Card className="bg-zinc-950 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-lg text-zinc-200">Строительство и продажа</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-[1fr_1fr_1fr] gap-4 mb-4 text-xs text-zinc-500">
                <div></div>
                <div>Строительство, ₽</div>
                <div>Цена продажи, ₽</div>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-[1fr_1fr_1fr] gap-4 items-center">
                  <div className="flex items-center gap-2 text-sm text-zinc-300"><Building2 className="w-4 h-4 text-zinc-500"/> Жильё <span className="text-xs text-zinc-500">за 1 м²</span></div>
                  <Input defaultValue="100000" className="bg-zinc-900 border-zinc-800 text-zinc-100" />
                  <Input defaultValue="200000" className="bg-zinc-900 border-zinc-800 text-zinc-100" />
                </div>
                <div className="grid grid-cols-[1fr_1fr_1fr] gap-4 items-center">
                  <div className="flex items-center gap-2 text-sm text-zinc-300"><Store className="w-4 h-4 text-zinc-500"/> Коммерция <span className="text-xs text-zinc-500">за 1 м²</span></div>
                  <Input defaultValue="80000" className="bg-zinc-900 border-zinc-800 text-zinc-100" />
                  <Input defaultValue="150000" className="bg-zinc-900 border-zinc-800 text-zinc-100" />
                </div>
                <div className="grid grid-cols-[1fr_1fr_1fr] gap-4 items-center">
                  <div className="flex items-center gap-2 text-sm text-zinc-300"><Car className="w-4 h-4 text-zinc-500"/> Парковки <span className="text-xs text-zinc-500">за 1 место</span></div>
                  <Input defaultValue="500000" className="bg-zinc-900 border-zinc-800 text-zinc-100" />
                  <Input defaultValue="1000000" className="bg-zinc-900 border-zinc-800 text-zinc-100" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Земля и доп расходы */}
          <Card className="bg-zinc-950 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-lg text-zinc-200">Земля и дополнительные расходы</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-zinc-400">Стоимость земельного участка</label>
                  <div className="relative">
                    <Input defaultValue="12000000" className="bg-zinc-900 border-zinc-800 text-zinc-100 pr-8" />
                    <span className="absolute right-3 top-2 text-zinc-500 text-sm">₽</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-zinc-400">Прочие расходы без земли</label>
                  <div className="relative">
                    <Input defaultValue="12000000" className="bg-zinc-900 border-zinc-800 text-zinc-100 pr-8" />
                    <span className="absolute right-3 top-2 text-zinc-500 text-sm">₽</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-zinc-500 mt-4">Проектирование, благоустройство и инфраструктура. Земля учитывается отдельной строкой.</p>
            </CardContent>
          </Card>

          {/* Распределение по годам */}
          <Card className="bg-zinc-950 border-zinc-800">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg text-zinc-200">Распределение по годам</CardTitle>
              <div className="flex items-center gap-2">
                <span className="text-sm text-zinc-400">Срок проекта</span>
                <Select defaultValue="3">
                  <SelectTrigger className="w-[100px] bg-zinc-900 border-zinc-800 text-zinc-100 h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="3">3 года</SelectItem>
                    <SelectItem value="5">5 лет</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="w-full text-sm">
                <div className="grid grid-cols-3 py-2 border-b border-zinc-800 text-zinc-500 font-medium">
                  <div>Период</div>
                  <div className="text-center">Доля затрат</div>
                  <div className="text-center">Доля поступлений</div>
                </div>
                {[
                  { year: "Год 1", cost: "60 %", rev: "0 %" },
                  { year: "Год 2", cost: "40 %", rev: "20 %" },
                  { year: "Год 3", cost: "0 %", rev: "80 %" },
                ].map((row, i) => (
                  <div key={i} className="grid grid-cols-3 py-3 border-b border-zinc-800/50 items-center">
                    <div className="text-zinc-300">{row.year}</div>
                    <div className="px-4"><Input defaultValue={row.cost} className="bg-zinc-900 border-zinc-800 text-zinc-100 text-center h-8" /></div>
                    <div className="px-4"><Input defaultValue={row.rev} className="bg-zinc-900 border-zinc-800 text-zinc-100 text-center h-8" /></div>
                  </div>
                ))}
                <div className="grid grid-cols-3 py-3 items-center font-medium">
                  <div className="text-zinc-200">Итого</div>
                  <div className="text-center text-zinc-200">100 %</div>
                  <div className="text-center text-zinc-200">100 %</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-zinc-500 mt-4">
                <CheckCircle2 className="w-4 h-4" /> Затраты и поступления распределены на 100%
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Сводка модели */}
        <div>
          <Card className="bg-zinc-900 border-zinc-800 sticky top-24">
            <CardHeader>
              <CardTitle className="text-lg text-zinc-200">Сводка модели</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-zinc-400">
                  <span>Общие затраты</span>
                  <span className="text-zinc-100 font-medium">150,0 млн ₽</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Выручка</span>
                  <span className="text-zinc-100 font-medium">250,0 млн ₽</span>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-800">
                <div className="text-sm text-zinc-400 mb-1">Прибыль проекта</div>
                <div className="text-3xl font-bold text-zinc-100">100,0 млн ₽</div>
              </div>

              <div className="space-y-3 text-sm pt-4 border-t border-zinc-800">
                <div className="flex justify-between text-zinc-400">
                  <span>ROI</span>
                  <span className="text-zinc-100 font-medium">66,67%</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Рентабельность продаж</span>
                  <span className="text-zinc-100 font-medium">40,00%</span>
                </div>
              </div>

              <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white gap-2 mt-4">
                Рассчитать модель <ArrowRight className="w-4 h-4" />
              </Button>
              <p className="text-xs text-zinc-500 text-center mt-4">
                Предполагается продажа 100% указанных площадей и машино-мест.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex justify-between items-center pt-8 border-t border-zinc-800 mt-8">
        <Button variant="ghost" className="text-zinc-400 gap-2 hover:text-zinc-100">
          <ArrowLeft className="w-4 h-4" /> Исходные данные
        </Button>
        <Button className="bg-orange-500 hover:bg-orange-600 text-white gap-2">
          Показать результаты <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}