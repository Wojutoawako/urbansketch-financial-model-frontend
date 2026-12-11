import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CircleCheck } from "lucide-react";
import { VisXYContainer, VisGroupedBar, VisAnnotations,
	VisAxis, VisBulletLegend, VisDonut,
	VisSingleContainer, VisTooltip } from "@unovis/react";
import { type GenericDataRecord, Donut, GroupedBar } from "@unovis/ts";
import { useResults } from "@/App";
import { Button } from "@/components/ui/button";
import { ZodAssumptions, ZodFinancialModelInput, ZodSchedule } from "@/types/zod";
import { useSharedModel } from "../Startup";

export function Results() {
	const results = useResults()
	const data = useSharedModel()

	// console.log(JSON.stringify(results, null, 2))

	const x = (d: GenericDataRecord) => d.year
	const y = [
		(d: GenericDataRecord) => d.costs / 1_000_000,
		(d: GenericDataRecord) => d.revenue / 1_000_000,
		(d: GenericDataRecord) => d.net / 1_000_000,
		(d: GenericDataRecord) => d.cumulative / 1_000_000
	]

	const cashFlowLegend = [
		{ name: "Затраты", color: "var(--color-red-700)" },
		{ name: "Доходы", color: "var(--color-yellow-700)" },
		{ name: "Прибыль", color: "var(--color-blue-700)" },
		{ name: "Суммарная прибыль", color: "var(--color-green-700)" },
	]

	const triggers = {
		[Donut.selectors.segment]: d => `
			<span>${(d.value / 1_000_000).toFixed(2)}
			${ ZodAssumptions.shape.currency.meta()![data.assumptions.currency]!.Suffix }
			${ ZodAssumptions.shape.currency.meta()![data.assumptions.currency]!.Sign }</span>
		`,
		[GroupedBar.selectors.bar]: (d, i) => `
			<span>${Object.entries(d).filter(([k, v], idx) => idx === i + 1).map(([_, v]) => v)}</span>
		`
	}

	const onCalculateClicked = async () => {
		const validation = ZodFinancialModelInput.safeParse(
			{
				quantities: data.quantities,
				assumptions: data.assumptions,
				schedule: data.schedule
			}
		)

		if (validation.success) {
			const headers = new Headers({
				["Content-Type"]: "application/json"
			})

			const response = await fetch("http://localhost:5207/api/financial-models/calculate", {
				method: "POST",
				body: JSON.stringify(validation.data),
				headers: headers
			})

			if (response.ok) {
				results.recalculate!(JSON.parse(await response.text()))
			}
		}
	}

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between p-8 space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-zinc-100 mb-1">Результаты расчёта</h2>
          <p className="text-sm text-zinc-400">Экономика выбранной концепции за весь срок проекта</p>
        </div>
        <div
					className="
						text-xs
						text-emerald-400
						bg-emerald-950/30
						px-3
						py-1
						rounded-full
						border
						border-emerald-900/50
						flex
						items-center
						gap-2"
				>
          <CircleCheck className="w-3 h-3" />
					Расчёт выполнен
        </div>
      </div>

			{
				results.results !== undefined
				? <div className="p-8 space-y-6">
					{/* KPI Cards */}
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
						{
							[
								{
									title: "Общие затраты", description: "Строительство, земля и прочие расходы",
									value: ((results.results.costs.total as number) / 1_000_000).toFixed(2),
									unit: `${ZodAssumptions.shape.currency.meta()![data.assumptions.currency]!.Suffix} ${ZodAssumptions.shape.currency.meta()![data.assumptions.currency]!.Sign}`
								},
								{
									title: "Потенциальная выручка", description: "Продажа всех площадей и парковок",
									value: ((results.results.revenue.total as number) / 1_000_000).toFixed(2),
									unit: `${ZodAssumptions.shape.currency.meta()![data.assumptions.currency]!.Suffix} ${ZodAssumptions.shape.currency.meta()![data.assumptions.currency]!.Sign}`
								},
								{
									title: "Прибыль проекта", description: "Выручка за вычетом всех затрат",
									value: ((results.results.profit as number) / 1_000_000).toFixed(2),
									unit: `${ZodAssumptions.shape.currency.meta()![data.assumptions.currency]!.Suffix} ${ZodAssumptions.shape.currency.meta()![data.assumptions.currency]!.Sign}`
								},
								{
									title: "ROI", description: "Прибыль / общие затраты",
									value: (results.results.roiPercent as number).toFixed(2),
									unit: `%`
								},
							]
								.map((v, i) => {
									return (<KPICard
														key={i}
														title={ v.title }
														description={ v.description }
														value={ v.value }
														unit={ v.unit }
													/>)
								})
						}
					</div>

					<div className="flex flex-wrap grow justify-between gap-6">
						{/* Денежный поток Chart */}
						<div className="flex-1 flex flex-col grow justify-center items-center border rounded-[15] border-zinc-800">
							<VisXYContainer
								className="flex-1 w-full"
								padding={ { top: 28, left: 5, right: 0, bottom: 5 } }
								duration={ 300 }
								>
								<VisGroupedBar
									data={ results.results.cashFlows }
									x={ x }
									y={ y }
									dataStep={ 1 }
									barPadding={ 0.3 }
									color={ cashFlowLegend.map(l => l.color) }
								/>

								<VisAxis
									type="x"
									x={ x }
									label={
										ZodSchedule.shape.periodType.meta()![data.schedule.periodType]!.Singular
									}
									fullSize={ false }
									gridLine={ false }
									numTicks={ results.results.cashFlows.length - 1 }
								/>
								<VisAxis
									type="y"
									y={ y }
									label={
										`${ZodAssumptions.shape.currency.meta()![data.assumptions.currency]!.Suffix}
										${ZodAssumptions.shape.currency.meta()![data.assumptions.currency]!.Sign}`
									}
									fullSize={ false }
								/>

								{/* <VisTooltip triggers={ triggers } /> */}

								<VisAnnotations items={ [{x: "30%", y: 0, content: {
									text: "Денежный поток", marginTop: 5, marginBottom: 5,
									color: "var(--color-zinc-200)", fontSize: 18, className: "font-sans font-semibold" },
								}] }
								/>
							</VisXYContainer>

							<VisBulletLegend items={ cashFlowLegend } className="p-5" />
						</div>

						{/* Структура затрат */}
						<div className="flex-1 flex flex-col grow justify-center items-center border rounded-[15] border-zinc-800">
							<VisSingleContainer
								className="flex-1 w-full text-zinc-200"
								data={ Object.entries(results.results.costs)
									.filter(([k, _]) => k !== "total")
									.map(([k, v]) => v)
								}
								duration={ 300 }
								margin={ { right: 5, left: 5, top: 10 } }
							>
								<VisDonut
									value={ (d: number) => d }
									centralLabel={ "Структура затрат" }
									centralSubLabel={ `Всего:
										${(results.results.costs.total / 1_000_000).toFixed(2)}
										${ ZodAssumptions.shape.currency.meta()![data.assumptions.currency]!.Suffix }
										${ ZodAssumptions.shape.currency.meta()![data.assumptions.currency]!.Sign }` }
									cornerRadius={ 5 }
									showBackground={ false }
									padAngle={ 0.01 }
								/>

								<VisTooltip triggers={ triggers } />
							</VisSingleContainer>

							<VisBulletLegend
								items={ Object.entries(results.results.costs)
									.filter(([k, v]) => k !== "total" && v !== 0)
									.map(([k, v]) => ({name: {
										["residential"]: "Жильё",
										["commercial"]: "Коммерция",
										["parking"]: "Парковки",
										["land"]: "Земельный участок",
										["additional"]: "Прочие расходы"
									}[k]!}))
								}
								className="p-5"
							/>

							<div className="flex w-full items-center justify-around text-xl">
								<span className="p-5 text-zinc-500">Рентабельность продаж</span>
								<span className="p-5 text-zinc-100">{ (results.results.salesMarginPercent as number).toFixed(2) } %</span>
							</div>
						</div>
					</div>

					{/* Потоки по периодам - таблица */}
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
									{results.results.cashFlows
									.map((row, i) => (
										<div key={i} className={`grid grid-cols-5 py-3 border-b border-zinc-800/50 text-right ${row.isBold ? 'font-bold text-zinc-100 bg-zinc-900/30' : 'text-zinc-300'}`}>
											<div className="text-left">
												{ ZodSchedule.shape.periodType.meta()![data.schedule.periodType]!.Singular } { row.year }
											</div>
											<div>{row.costs}</div>
											<div>{row.revenue}</div>
											<div className={row.net >= 0 ? 'text-emerald-400' : ''}>
												{row.net >= 0 ? "+" : null}{row.net}
											</div>
											<div className={row.cumulative > 0 ? 'text-emerald-400' : ''}>
												{row.cumulative >= 0 ? "+" : null}{row.cumulative}
											</div>
										</div>
									))}
									<div className="grid grid-cols-5 py-3 text-right font-bold">
										<div className="text-left">
											{ "Итого" }
										</div>
										<div>{results.results.costs.total}</div>
										<div>{results.results.revenue.total}</div>
										<div className={results.results.profit >= 0 ? 'text-emerald-400' : ''}>
											{results.results.profit >= 0 ? "+" : null}{results.results.profit}
										</div>
										<div className={results.results.profit > 0 ? 'text-emerald-400' : ''}>
											{results.results.profit >= 0 ? "+" : null}{results.results.profit}
										</div>
									</div>
								</div>
						</CardContent>
					</Card>
				</div>
				: <Button
						size={ "lg" }
						className="mb-10 self-center bg-orange-500 hover:bg-orange-600 text-white"
						onClick={ onCalculateClicked }
					>
					Рассчитать модель
				</Button>
			}
    </div>
  );
}

function KPICard({value, unit, title, description}) {
	return (
		<Card className="bg-zinc-900  border-zinc-800">
			<CardContent className="p-6">
				<div className="text-sm text-zinc-400 mb-2">{ title }</div>
				<div className="text-2xl font-bold text-zinc-100 mb-2">
					{ value } { unit }
				</div>
				<div className="text-xs text-zinc-500">{ description }</div>
			</CardContent>
		</Card>
	)
}
