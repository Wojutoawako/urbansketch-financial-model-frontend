import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CircleCheck, PenLine, ArrowRight, LayoutGrid, Database, CircleAlert, X } from "lucide-react";
import { useState } from "react";
import { ZodQuantites } from "@/types/zod";
import { useMockData, useSharedModel } from "../Startup";
import { useNavigate } from "react-router";
import { useActiveTab } from "@/components/layout/Sidebar";

export function InitialData() {
	const mock = useMockData()
	const nav = useNavigate()
	const tab = useActiveTab()

	const data = useSharedModel()
	const currentConcept = data

	const [conceptId, setConceptId] = useState(mock[0]?.Id)
	// const currentConcept = mock.find(el => el.Id === conceptId)

	const [residentialConstructionArea, setResidentialConstructionArea] =
		useState<number>(data.quantities.residentialConstructionArea)
	const [commercialConstructionArea, setCommercialConstructionArea] =
		useState<number>(data.quantities.commercialConstructionArea)
	const [parkingSonctructionSpaces, setParkingSonctructionArea] =
		useState<number>(data.quantities.parkingConstructionSpaces)

	data.quantities.residentialConstructionArea = residentialConstructionArea
	data.quantities.commercialConstructionArea = commercialConstructionArea
	data.quantities.parkingConstructionSpaces = parkingSonctructionSpaces

	const onToParamsButtonClicked = () => {
		const validation = ZodQuantites.safeParse(data.quantities)

		if (validation.success) {
			tab?.switchTab("params")
		}
	}

	const onChangeConceptClicked = () => {
		nav("/")
	}

  return (
    <div className="p-8 space-y-6">
			{/* Вынести переключатель в header */}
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

      <header className="flex items-center justify-between mt-8">
        <div>
          <h2 className="text-xl font-semibold text-primary">
						Исходные данные
					</h2>
          <h3 className="text-sm text-muted">
						Технико-экономические показатели выбранной концепции
					</h3>
        </div>
      </header>

      <main className="flex flex-wrap gap-6">
				{/* Показатели */}
        <Card className="h-fit lg:flex-2 bg-table border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg text-primary">
							Показатели концепции
						</CardTitle>
            <Button
							variant={"outline"}
							size={"sm"}
							className="text-primary gap-2 hover:text-zinc-100"
							onClick={ onChangeConceptClicked }
						>
              <PenLine className="w-4 h-4" />
							Изменить ТЭП
            </Button>
          </CardHeader>

          <CardContent className="bg-table-foreground">
            <div className="w-full text-sm">
              <div className="
								grid
								grid-cols-3
								py-3
								border-b
								border-table-border
								text-primary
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
											<div key={i} className="grid grid-cols-3 py-3 not-last:border-b border-table-border text-primary">
												<div>
													{ meta.Name as string }
												</div>
												<div className="text-right">{v}</div>
												<div className="text-right w-16 text-muted">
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
						bg-background
						border-border
						lg:flex-1
					`}>
            <CardHeader>
              <CardTitle className="text-lg text-primary">Строительные площади</CardTitle>
            </CardHeader>

            <CardContent className="space-y-6">
							{
								[{
									saleArea: currentConcept.quantities.residentialSaleArea,
									constructionArea: residentialConstructionArea,
									setter: setResidentialConstructionArea,
									title: "Коэффициент для жилья",
									subTitle: ZodQuantites.shape.residentialConstructionArea.meta()!.Name,
									unit: ZodQuantites.shape.residentialConstructionArea.meta()!.Unit
								},
								{
									saleArea: currentConcept.quantities.commercialSaleArea,
									constructionArea: commercialConstructionArea,
									setter: setCommercialConstructionArea,
									title: "Коэффициент для коммерции",
									subTitle: ZodQuantites.shape.commercialConstructionArea.meta()!.Name,
									unit: ZodQuantites.shape.commercialConstructionArea.meta()!.Unit
								},
								{
									saleArea: currentConcept.quantities.parkingSaleSpaces,
									constructionArea: parkingSonctructionSpaces,
									setter: setParkingSonctructionArea,
									title: "Коэффициент для парковочных мест",
									subTitle: ZodQuantites.shape.parkingConstructionSpaces.meta()!.Name,
									unit: ZodQuantites.shape.parkingConstructionSpaces.meta()!.Unit
								}]
									.map((v, i) => {
										return (<ConstructionAreaForm
															key={i}
															saleArea={ v.saleArea }
															constructionArea={ v.constructionArea }
															setter={ v.setter }
															title={ v.title }
															subTitle={ v.subTitle }
															unit={ v.unit }
														/>)
									})
							}
              <p className="text-xs text-muted">
								Коэффициент 1,00 означает, что строительная площадь равна продаваемой.
							</p>
            </CardContent>
          </Card>

					{/* Чекбокс для проверки условий */}
          <Card className="bg-background border-border">
             <CardHeader>
              <CardTitle className="text-base text-primary">Готовность к расчёту</CardTitle>
            </CardHeader>

            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-primary">
								{
									data.quantities.commercialSaleArea > 0 && data.quantities.residentialSaleArea > 0
									? <CircleCheck className="w-4 h-4 text-chart-2" />
									: <CircleAlert className="w-4 h-4 text-chart-4" />
								}
								Жильё, коммерция и парковки
							</div>

              <div className="flex items-center gap-2 text-sm text-primary">
								{
									data.quantities.commercialConstructionArea > 0 && data.quantities.residentialConstructionArea > 0
									? <CircleCheck className="w-4 h-4 text-chart-2" />
									: <CircleAlert className="w-4 h-4 text-chart-4" />
								}
								Строительные площади заданы
							</div>

              <div className="flex items-center gap-2 text-sm text-primary">
								<CircleCheck className="w-4 h-4 text-chart-2" />
								Финансовые параметры доступны
							</div>

              <p className="text-xs text-muted pt-2">
								Проверьте данные и убедитесь, что все значения корректны.
							</p>
            </CardContent>
          </Card>
        </div>
      </main>

      <footer className="flex justify-between items-center pt-8 border-t border-border mt-8">
        <div className="flex items-center gap-2 text-sm text-muted">
          <Database className="w-4 h-4" />
					Данные загружены вручную без подключения к основной платформе
        </div>
        <Button variant={"destructive"} className="bg-accent" onClick={ onToParamsButtonClicked }>
          К финансовым параметрам
					<ArrowRight className="w-4 h-4" />
        </Button>
      </footer>
    </div>
  );
}

function ConstructionAreaForm({saleArea, constructionArea, setter, title, subTitle, unit}) {
	const [switchState, setSwitchState] = useState("coefficient")

	return (
		<div className={`
			flex
			flex-col
			gap-y-5
		`}>
			{/* Switch */}
			<div className={`
				flex
				bg-popover
				p-1
				rounded-lg
			`}>
				<Button
					variant={"ghost"}
					className={`
						flex-1
						text-sm
						p-1.5
						text-primary
						hover:text-secondary
						rounded-md
						rounded-r-none
						shadow-sm
						${switchState === "coefficient" ? "border-l-9 border-accent bg-accent/10 text-accent pointer-events-none" : null}
					`}
						onClick={() => setSwitchState("coefficient")}
				>
					Через коэффициент
				</Button>

				<Button
					variant={"ghost"}
					className={`
						flex-1
						text-sm
						p-1.5
						text-primary
						hover:text-secondary
						rounded-md
						rounded-l-none
						shadow-sm
						${switchState === "manual" ? "border-r-9 border-accent bg-accent/10 text-accent pointer-events-none" : null}
					`}
					onClick={() => setSwitchState("manual")}
				>
					Вручную
				</Button>
			</div>

			<div className="space-y-2">
				<label className="text-sm text-muted">{title}</label>
				<div className="group relative transition-all duration-300">
					<Input
						type="number"
						min={ 0 }
						onChange={(ev) => {
							if (switchState.toLowerCase() === "coefficient") {
								setter(saleArea * ev.target.valueAsNumber)
							} else {
								setter(ev.target.valueAsNumber)
							}
						}}
						defaultValue={ 1.0 }
						className="bg-input text-primary"
					/>
					<X className="absolute right-3 group-hover:right-8 group-focus-within:right-8 top-2.5 text-primary h-4 w-4" />
				</div>

				<div className="flex flex-wrap justify-between text-sm pt-2">
					<span className="text-primary">{subTitle}</span>
					<span className="text-primary font-medium">
						{constructionArea ?? saleArea} {unit}
					</span>
				</div>
			</div>
		</div>
	)
}
