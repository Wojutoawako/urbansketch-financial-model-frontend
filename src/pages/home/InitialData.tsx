import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertCircle, CircleCheck, PenLine, ArrowRight, LayoutGrid, Database } from "lucide-react";
import { useState } from "react";
import type { FinancialModelInput } from "@/types";

export interface Concept {
	Name: string
	Id: string
	Input: FinancialModelInput
}

const mapper: {[x: string]: string} = {
	["residentialSaleArea"]: "Площадь жилой застройки",
	["commercialSaleArea"]: "Площадь коммерческой застройки",
	["parkingSaleSpaces"]: "Парковочные места",
}

export function InitialData() {
	const mock: Concept[] = [
		{ Name: "Жилой квартал", Id: "01", Input: {
			quantities: {
				residentialSaleArea: 1000,
				residentialConstructionArea: undefined,
				commercialSaleArea: 200,
				commercialConstructionArea: undefined,
				parkingSaleSpaces: 20,
				parkingConstructionSpaces: undefined
			},
			assumptions: undefined,
			schedule: undefined
			// ["Количество жителей"]: {Value: 40, Unit: "чел."},
			// ["Количество зданий"]: {Value: 2, Unit: "шт."},
			// ["Максимальная этажность"]: {Value: 5, Unit: "эт."},
			// ["Социальные площадки"]: {Value: 150, Unit: "м²"},
			// ["Места в детских садах"]: {Value: 0, Unit: "мест"},
			// ["Места в школах"]: {Value: 0, Unit: "мест"},
		}},
		{ Name: "Коммерческий фронт", Id: "02", Input: {
			quantities: {
				residentialSaleArea: 750,
				residentialConstructionArea: undefined,
				commercialSaleArea: 450,
				commercialConstructionArea: undefined,
				parkingSaleSpaces: 20,
				parkingConstructionSpaces: undefined
			},
			assumptions: undefined,
			schedule: undefined
			// ["Количество жителей"]: {Value: 40, Unit: "чел."},
			// ["Количество зданий"]: {Value: 2, Unit: "шт."},
			// ["Максимальная этажность"]: {Value: 5, Unit: "эт."},
			// ["Социальные площадки"]: {Value: 150, Unit: "м²"},
			// ["Места в детских садах"]: {Value: 0, Unit: "мест"},
			// ["Места в школах"]: {Value: 0, Unit: "мест"},
		}},
	];

	const [conceptId, setConceptId] = useState("01")
	const currentConcept = mock.find(el => el.Id === conceptId)

	const [constructionAreaSwitchState, setSwitchState] = useState("coefficient")

	const [resultResidentialConstructionArea, setRRCA] =
		useState(currentConcept?.Input.quantities.residentialSaleArea)
	const [resultCommertialConstructionArea, setRCCA] =
		useState(currentConcept?.Input.quantities.commercialSaleArea)

	async function onToParamsButtonClicked() {
		const fd = new FormData()
		const json = JSON.stringify({
			residentialSaleableArea: 233,
			residentialConstructionArea: 233,
			commercialSaleableArea: 233,
			commercialConstructionArea: 233,
			parkingSpaces: 233,
			parkingConstructionSpaces: 233,
		})

		const file = new File([json], "file.json")
		fd.append("file", file)

		const resp = await fetch("http://localhost:5207/api/tep/import", {
			method: "POST",
			body: fd,
		})
	}

  return (
    <div className="p-8 space-y-6">
      <div className="
				flex
				items-center
				gap-4
				bg-zinc-900/50
				p-4
				rounded-lg
				border
				border-zinc-800"
			>
        <div className="bg-orange-500/20 p-2 rounded-md">
					<LayoutGrid className="w-5 h-5 text-orange-500" />
        </div>
        <div>
          <div className="text-xs text-zinc-400">Вариант застройки</div>
          <Select defaultValue={conceptId} onValueChange={setConceptId} >
            <SelectTrigger
							className="
								border-none
								bg-transparent
								h-auto
								p-4
								text-base
								font-semibold
								text-zinc-100
								focus:ring-0"
						>
              <SelectValue placeholder="Выберите вариант" />
            </SelectTrigger>
						{/* Выбор варианта застройки */}
            <SelectContent>
							{mock.map((el, i) => {
								return (
									<SelectItem key={i} value={el.Id} >{el.Id} · {el.Name}</SelectItem>
								);
							})}
            </SelectContent>
          </Select>
        </div>
        <div className="ml-auto flex items-center gap-2 text-sm text-zinc-400">
          <CircleCheck className="w-4 h-4" />
					<span>Демонстрационные данные</span>
        </div>
      </div>

      <div className="flex items-center justify-between mt-8">
        <div>
          <h2 className="text-xl font-semibold text-zinc-100">
						Исходные данные
					</h2>
          <h3 className="text-sm text-zinc-400">
						Технико-экономические показатели выбранной концепции
					</h3>
        </div>

        <div className="
					text-xs
					text-orange-400
					bg-orange-950/30
					px-3
					py-1
					rounded-full
					border
					border-orange-900/50"
				>
          Учебный источник
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				{/* Показатели */}
        <Card className="lg:col-span-2 bg-zinc-950 border-zinc-800">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg text-zinc-200">
							Показатели концепции
						</CardTitle>
            <Button variant="ghost" size="sm" className="text-zinc-400 gap-2 hover:text-zinc-100">
              <PenLine className="w-4 h-4" />
							Изменить ТЭП
            </Button>
          </CardHeader>

          <CardContent>
            <div className="w-full text-sm">
              <div className="
								grid
								grid-cols-3
								py-3
								border-b
								border-zinc-800
								text-zinc-500
								font-medium"
							>
                <div>Показатель</div>
                <div className="text-right">Значение</div>
                <div className="text-right w-16">Ед.</div>
              </div>
              { Object.entries(currentConcept!.Input.quantities)
								.concat(Object.entries(currentConcept!.Input.assumptions ?? []))
								.concat(Object.entries(currentConcept!.Input.schedule ?? []))
								.map(([k, v], i) => {
									if (mapper[k]) {
										return [mapper[k], v]
									}

									return [k, v]
								})
								.map(([k, v], i) => (
									<div key={i} className="grid grid-cols-3 py-3 border-b border-zinc-800/50 text-zinc-300">
										<div>{k}</div>
										<div className="text-right">{v}</div>
										{/* <div className="text-right w-16 text-zinc-500">{v.Unit}</div> */}
									</div>
								))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
					{/* Строительные площади */}
          <Card className="bg-zinc-950 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-lg text-zinc-200">Строительные площади</CardTitle>
            </CardHeader>

						{/* Вынести в отдельный тип данных и добавить switch */}
            <CardContent className="space-y-6">
							{/* Switch */}
              <div className="flex gap-x-1.5 bg-zinc-900 p-1 rounded-lg">
                <Button className={`
									flex-1
									text-sm
									p-1.5
									bg-zinc-800
									hover:bg-orange-700
									${constructionAreaSwitchState.toLowerCase() === "coefficient" ? "bg-orange-500" : ""}
									text-zinc-100
									rounded-md
									shadow-sm
									`}
									onClick={() => setSwitchState("coefficient")}
									disabled={constructionAreaSwitchState.toLowerCase() === "coefficient"}
								>
									Через коэффициент
								</Button>
                <Button className={`
									flex-1
									text-sm
									p-1.5
									bg-zinc-800
									hover:bg-orange-700
									${constructionAreaSwitchState.toLowerCase() === "manual" ? "bg-orange-500" : ""}
									text-zinc-100
									rounded-md
									shadow-sm
									`}
									onClick={() => setSwitchState("manual")}
									disabled={constructionAreaSwitchState.toLowerCase() === "manual"}
								>
									Вручную
								</Button>
              </div>

							{/* В отдельный тип данных */}
              <div className="space-y-2">
                <label className="text-sm text-zinc-400">Коэффициент для жилья</label>
                <div className="relative">
                  <Input type="number" onChange={(ev) => {
										if (constructionAreaSwitchState.toLowerCase() === "coefficient") {
											setRRCA(currentConcept!.Input.quantities.residentialSaleArea * ev.target.valueAsNumber)
										} else {
											setRRCA(ev.target.valueAsNumber)
										}
									}}
										defaultValue={0.0} className="bg-zinc-900 border-zinc-800 text-zinc-100" />
                  <span className="absolute right-3 top-2 text-zinc-500 text-sm">x</span>
                </div>
                <div className="flex justify-between text-sm pt-2">
                  <span className="text-zinc-400">Строительная жилая площадь</span>
                  <span className="text-zinc-100 font-medium">
										{resultResidentialConstructionArea}
										{"кв. м."}
									</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-zinc-400">Коэффициент для коммерции</label>
                <div className="relative">
                  <Input type="number" onChange={(ev) => {
										if (constructionAreaSwitchState.toLowerCase() === "coefficient") {
											setRCCA(currentConcept!.Input.quantities.commercialSaleArea * ev.target.valueAsNumber)
										} else {
											setRCCA(ev.target.valueAsNumber)
										}
									}}
										defaultValue={0.0} className="bg-zinc-900 border-zinc-800 text-zinc-100" />
                  <span className="absolute right-3 top-2 text-zinc-500 text-sm">x</span>
                </div>
                <div className="flex justify-between text-sm pt-2">
                  <span className="text-zinc-400">Строительная коммерческая площадь</span>
                  <span className="text-zinc-100 font-medium">
										{resultCommertialConstructionArea}
										{"кв. м."}
									</span>
                </div>
              </div>
              <p className="text-xs text-zinc-500">
								Коэффициент 1,00 означает, что строительная площадь равна продаваемой.
							</p>
            </CardContent>
          </Card>

					{/* Автоматический чекбокс для проверки условий */}
          <Card className="bg-zinc-900 border-zinc-800">
             <CardHeader>
              <CardTitle className="text-base text-zinc-200">Готовность к расчёту</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-zinc-300">
								<CircleCheck className="w-4 h-4 text-green-300" />
								Жильё, коммерция и парковки
							</div>
              <div className="flex items-center gap-2 text-sm text-zinc-300">
								<CircleCheck className="w-4 h-4 text-green-300" />
								Строительные площади заданы
							</div>
              <div className="flex items-center gap-2 text-sm text-zinc-300">
								<CircleCheck className="w-4 h-4 text-green-300" />
								Финансовые параметры доступны
							</div>
              <p className="text-xs text-zinc-500 pt-2">
								Первый вариант использует контрольный пример из ТЗ. Земля и прочие расходы вместе — 24 млн ₽.
							</p>
            </CardContent>
          </Card>

					{/* Подсказка-предупреждение (можно использовать для гайдов) */}
          <div className="bg-orange-950/20 border border-orange-900/50 p-4 rounded-lg flex gap-3">
            <AlertCircle className="w-5 h-5 text-orange-500 shrink-0" />
            <div className="text-sm">
              <div className="font-medium text-orange-500 mb-1">Две разные площади</div>
              <div className="text-zinc-400">Выручка зависит от продаваемой площади, а стоимость строительства — от строительной.</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center pt-8 border-t border-zinc-800 mt-8">
        <div className="flex items-center gap-2 text-sm text-zinc-500">
          <Database className="w-4 h-4" />
					Учебные данные вместо подключения к платформе
        </div>
        <Button className="bg-orange-500 hover:bg-orange-600 text-white gap-2" onClick={ onToParamsButtonClicked }>
          К финансовым параметрам
					<ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
