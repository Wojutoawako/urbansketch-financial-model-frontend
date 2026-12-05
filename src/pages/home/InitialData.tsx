import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CircleCheck, PenLine, ArrowRight, LayoutGrid, Database, CircleAlert } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { ZodQuantites } from "@/types/zod";
import { useMockData, useSharedModel } from "../Startup";
import { useNavigate } from "react-router";
import { useActiveTab } from "@/components/layout/Sidebar";

export function InitialData() {
	const mock = useMockData()
	const nav = useNavigate()
	const tab = useActiveTab()

	const data = useSharedModel()

	const [conceptId, setConceptId] = useState(mock[0]?.Id)
	// const currentConcept = mock.find(el => el.Id === conceptId)

	const currentConcept = data

	const [switchState, setSwitchState] = useState("coefficient")

	const [residentialConstructionArea, setResidentialConstructionArea] =
		useState<number | undefined>(undefined)
	const [commercialConstructionArea, setCommercialConstructionArea] =
		useState<number | undefined>(undefined)

	const hideConstructionArea = useMemo(() => {
		return currentConcept.quantities.commercialConstructionArea > 0 || currentConcept.quantities.residentialConstructionArea > 0
	}, [currentConcept.quantities.commercialConstructionArea, currentConcept.quantities.residentialConstructionArea])

	useEffect(() => {
		if (!hideConstructionArea) {
			data.quantities.residentialConstructionArea = residentialConstructionArea ?? 0
			data.quantities.commercialConstructionArea = commercialConstructionArea ?? 0
		}
	}, [residentialConstructionArea, commercialConstructionArea])

	function onToParamsButtonClicked() {
		const validation = ZodQuantites.safeParse(data.quantities)

		if (validation.success) {
			tab?.switchTab("params")
		}
	}

	function onChangeConceptClicked() {
		nav("/")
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

      <div className="flex flex-wrap gap-6">
				{/* Показатели */}
        <Card className="lg:flex-2 bg-zinc-950 border-zinc-800">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg text-zinc-200">
							Показатели концепции
						</CardTitle>
            <Button
							variant="ghost"
							size="sm"
							className="text-zinc-400 gap-2 hover:text-zinc-100"
							onClick={ onChangeConceptClicked }
						>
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
              {
								Object.entries(currentConcept.quantities)
									.map(([k, v], i) => {
										const meta = Object.entries(ZodQuantites.shape).find(([n]) => n === k)![1].meta()!

										return (
											<div key={i} className="grid grid-cols-3 py-3 border-b border-zinc-800/50 text-zinc-300">
												<div>
													{ meta.Name as string }
												</div>
												<div className="text-right">{v}</div>
												<div className="text-right w-16 text-zinc-500">
													{ meta.Unit as string }
												</div>
											</div>
											)
										}
									)
							}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6 lg:flex-1">
					{/* Строительные площади */}
          <Card className={`
						bg-zinc-950
						border-zinc-800
						${hideConstructionArea ? "hidden" : ""}
						lg:flex-1
						`}
					>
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
									hover:bg-orange-500
									${switchState.toLowerCase() === "coefficient" ? "bg-orange-700" : ""}
									text-zinc-100
									rounded-md
									shadow-sm
									`}
									onClick={() => setSwitchState("coefficient")}
									disabled={switchState.toLowerCase() === "coefficient"}
								>
									Через коэффициент
								</Button>
                <Button className={`
									flex-1
									text-sm
									p-1.5
									bg-zinc-800
									hover:bg-orange-500
									${switchState.toLowerCase() === "manual" ? "bg-orange-700" : ""}
									text-zinc-100
									rounded-md
									shadow-sm
									`}
									onClick={() => setSwitchState("manual")}
									disabled={switchState.toLowerCase() === "manual"}
								>
									Вручную
								</Button>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-zinc-400">Коэффициент для жилья</label>
                <div className="relative">
                  <Input
										type="number"
										min={ZodQuantites.shape.residentialConstructionArea.minValue ?? 0}
										onChange={(ev) => {
											if (switchState.toLowerCase() === "coefficient") {
												setResidentialConstructionArea(currentConcept.quantities.residentialSaleArea * ev.target.valueAsNumber)
											} else {
												setResidentialConstructionArea(ev.target.valueAsNumber)
											}
										}}
										defaultValue={ 1.0 }
										className="bg-zinc-900 border-zinc-800 text-zinc-100"
									/>
                  <span className="absolute right-3 top-2 text-zinc-500 text-sm">x</span>
                </div>
                <div className="flex justify-between text-sm pt-2">
                  <span className="text-zinc-400">Строительная жилая площадь</span>
                  <span className="text-zinc-100 font-medium">
										{residentialConstructionArea ?? currentConcept.quantities.residentialSaleArea}
										{"м²"}
									</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-zinc-400">Коэффициент для коммерции</label>
                <div className="relative">
                  <Input
										type="number"
										min={ZodQuantites.shape.commercialConstructionArea.minValue ?? 0}
										onChange={(ev) => {
											if (switchState.toLowerCase() === "coefficient") {
												setCommercialConstructionArea(currentConcept.quantities.commercialSaleArea * ev.target.valueAsNumber)
											} else {
												setCommercialConstructionArea(ev.target.valueAsNumber)
											}
										}}
										defaultValue={1.0}
										className="bg-zinc-900 border-zinc-800 text-zinc-100"
									/>
                  <span className="absolute right-3 top-2 text-zinc-500 text-sm">x</span>
                </div>
                <div className="flex justify-between text-sm pt-2">
                  <span className="text-zinc-400">Строительная коммерческая площадь</span>
                  <span className="text-zinc-100 font-medium">
										{commercialConstructionArea ?? currentConcept.quantities.commercialSaleArea}
										{"м²"}
									</span>
                </div>
              </div>
              <p className="text-xs text-zinc-500">
								Коэффициент 1,00 означает, что строительная площадь равна продаваемой.
							</p>
            </CardContent>
          </Card>

					{/* Чекбокс для проверки условий */}
          <Card className="bg-zinc-900 border-zinc-800">
             <CardHeader>
              <CardTitle className="text-base text-zinc-200">Готовность к расчёту</CardTitle>
            </CardHeader>

            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-zinc-300">
								{
									data.quantities.commercialSaleArea > 0 && data.quantities.residentialSaleArea > 0
									? <CircleCheck className="w-4 h-4 text-green-300" />
									: <CircleAlert className="w-4 h-4 text-yellow-300" />
								}
								Жильё, коммерция и парковки
							</div>

              <div className="flex items-center gap-2 text-sm text-zinc-300">
								{
									data.quantities.commercialConstructionArea > 0 && data.quantities.residentialConstructionArea > 0
									? <CircleCheck className="w-4 h-4 text-green-300" />
									: <CircleAlert className="w-4 h-4 text-yellow-300" />
								}
								Строительные площади заданы
							</div>

              <div className="flex items-center gap-2 text-sm text-zinc-300">
								<CircleCheck className="w-4 h-4 text-green-300" />
								Финансовые параметры доступны
							</div>

              <p className="text-xs text-zinc-500 pt-2">
								Проверьте данные и убедитесь, что все значения корректны.
							</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex justify-between items-center pt-8 border-t border-zinc-800 mt-8">
        <div className="flex items-center gap-2 text-sm text-zinc-500">
          <Database className="w-4 h-4" />
					Данные загружены вручную без подключения к основной платформе
        </div>
        <Button className="bg-orange-500 hover:bg-orange-600 text-white gap-2" onClick={ onToParamsButtonClicked }>
          К финансовым параметрам
					<ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
