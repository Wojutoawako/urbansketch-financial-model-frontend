import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, ArrowLeft, Building2, Store, Car, CircleCheck, CircleX, type LucideIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { type Period, type AdditionalCost } from "@/types";
import { ZodAssumptions, ZodFinancialModelInput, ZodSchedule } from "@/types/zod";
import { useSharedModel } from "../Startup";
import { useActiveTab } from "@/components/layout/Sidebar";
import { useResults } from "@/App";

function ConstructionAndSalesParams({title, constructionDefault,
	saleDefault, constructionSetter, saleSetter, icon}) {
	return (<div className="grid grid-cols-[1fr_1fr_1fr] gap-4 items-center">
					<div className="flex items-center gap-2 text-sm text-zinc-300">
						{ icon }
						<span>{ title }</span>
						<span className="text-xs text-zinc-500">за 1 м²</span>
					</div>
					<Input
						type="number"
						defaultValue={ constructionDefault }
						className="bg-zinc-900 border-zinc-800 text-zinc-100"
						onChange={ (ev) => constructionSetter(ev.currentTarget.valueAsNumber) }
					/>
					<Input
						type="number"
						defaultValue={ saleDefault }
						className="bg-zinc-900 border-zinc-800 text-zinc-100"
						onChange={ (ev) => saleSetter(ev.currentTarget.valueAsNumber) }
					/>
				</div>)
}

export function FinancialParams() {
	const data = useSharedModel()
	const tab = useActiveTab()
	const results = useResults()

	// Model values
	const [currency, _] = useState(data.assumptions.currency)
	const [residentialConstructionCostPerSqm, setResidentialConstructionCostPerSqm]
		= useState<number>(data.assumptions.residentialConstructionCostPerSqm)
	const [commercialConstructionCostPerSqm, setCommercialConstructionCostPerSqm]
		= useState<number>(data.assumptions.commercialConstructionCostPerSqm)
	const [parkingConstructionCostPerSpace, setParkingConstructionCostPerSpace]
		= useState<number>(data.assumptions.parkingConstructionCostPerSpace)
	const [residentialSalePricePerSqm, setResidentialSalePricePerSqm]
		= useState<number>(data.assumptions.residentialSalePricePerSqm)
	const [commercialSalePricePerSqm, setCommercialSalePricePerSqm]
		= useState<number>(data.assumptions.commercialSalePricePerSqm)
	const [parkingSalePricePerSpace, setParkingSalePricePerSpace]
		= useState<number>(data.assumptions.parkingSalePricePerSpace)
	const [landCost, setLandCost] = useState<number>(data.assumptions.landCost)
	const [additionalCosts, setAdditionalCosts]
		= useState<AdditionalCost[]>(data.assumptions.additionalCosts)

	const [periodType, setPeriodType] = useState(data.schedule.periodType)
	const [periods, setPeriods] = useState<Period[]>(data.schedule.periods.map(p => ({
		year: p.year,
		costShare: p.costShare * 100,
		revenueShare: p.revenueShare * 100
	})))

	// Displayed and intermediate values
	const [costShareSum, setCostShareSum] = useState(0)
	const [revenueShareSum, setRevenueShareSum] = useState(0)
	const [additionalCostsSum, setAdditionalCostsSum] = useState(0)

	// Total cost cached
	const totalCost = useMemo(() =>
		residentialConstructionCostPerSqm * data.quantities.residentialConstructionArea
			+ commercialConstructionCostPerSqm * data.quantities.commercialConstructionArea
			+ parkingConstructionCostPerSpace * data.quantities.parkingConstructionSpaces
			+ landCost
			+ additionalCosts
				.filter(el => !Number.isNaN(el.amount))
				.map(val => val.amount)
				.reduce((prv, crt) => prv + crt, 0)
	, [residentialConstructionCostPerSqm, commercialConstructionCostPerSqm,
		parkingConstructionCostPerSpace, landCost, additionalCostsSum])

	// Total revenue cached
	const totalRevenue = useMemo(() =>
			residentialSalePricePerSqm * data.quantities.residentialSaleArea
			+ commercialSalePricePerSqm * data.quantities.commercialSaleArea
			+ parkingSalePricePerSpace * data.quantities.parkingSaleSpaces
	, [residentialSalePricePerSqm, commercialSalePricePerSqm, parkingSalePricePerSpace])

	// Update shared model assumptions
	useEffect(() => {
		data.assumptions.additionalCosts = additionalCosts
		data.assumptions.commercialConstructionCostPerSqm = commercialConstructionCostPerSqm
		data.assumptions.commercialSalePricePerSqm = commercialSalePricePerSqm
		data.assumptions.landCost = landCost
		data.assumptions.residentialConstructionCostPerSqm = residentialConstructionCostPerSqm
		data.assumptions.residentialSalePricePerSqm = residentialSalePricePerSqm
		data.assumptions.additionalCosts = additionalCosts
		data.assumptions.parkingConstructionCostPerSpace = parkingConstructionCostPerSpace
		data.assumptions.parkingSalePricePerSpace = parkingSalePricePerSpace
	}, [additionalCosts, commercialConstructionCostPerSqm, commercialSalePricePerSqm,
		landCost, residentialConstructionCostPerSqm, residentialSalePricePerSqm, additionalCostsSum,
		parkingConstructionCostPerSpace, parkingSalePricePerSpace
	])

	// Update shared model schedule
	useEffect(() => {
		data.schedule.periodType = periodType
		data.schedule.periods = periods
			.filter(el => !Number.isNaN(el.costShare) && !Number.isNaN(el.revenueShare))
			.map(val => {
				return {
					year: val.year,
					costShare: val.costShare / 100,
					revenueShare: val.revenueShare / 100
				}
			})
	}, [costShareSum, revenueShareSum, periodType])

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

	const resizePeriods = (val: number) => {
		if (val < periods.length) {
			setPeriods((prev) => prev.filter((_, i) => i < val))
		} else {
			setPeriods([
				...periods,
				...Array.from({ length: val - periods.length }, (v, k) => ({
					year: periods.length + k + 1,
					costShare: Number.NaN,
					revenueShare: Number.NaN
				}))
			])
		}
	}

	const onToInitialDataClicked = () => {
		tab?.switchTab("initial")
	}

	const onToResultsClicked = () => {
		tab?.switchTab("results")
	}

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
                <span className="col-start-2">
									Строительство, { ZodAssumptions.shape.currency.meta()![currency]!.Sign }
								</span>
                <span className="col-start-3">
									Цена продажи, { ZodAssumptions.shape.currency.meta()![currency]!.Sign }
								</span>
              </div>

              <div className="space-y-4">
								{
									[{
										title: "Жильё", constructionDefault: residentialConstructionCostPerSqm,
										saleDefault: residentialSalePricePerSqm, constructionSetter: setResidentialConstructionCostPerSqm,
										saleSetter: setResidentialSalePricePerSqm, icon: <Building2 className="w-4 h-4 text-zinc-500" />
									},
									{
										title: "Коммерция", constructionDefault: commercialConstructionCostPerSqm,
										saleDefault: commercialSalePricePerSqm, constructionSetter: setCommercialConstructionCostPerSqm,
										saleSetter: setCommercialSalePricePerSqm, icon: <Store className="w-4 h-4 text-zinc-500" />
									},
									{
										title: "Парковки", constructionDefault: parkingConstructionCostPerSpace,
										saleDefault: parkingSalePricePerSpace, constructionSetter: setParkingConstructionCostPerSpace,
										saleSetter: setParkingSalePricePerSpace, icon: <Car className="w-4 h-4 text-zinc-500" />
									}].map((row, i) => {
										return (<ConstructionAndSalesParams
												title={row.title} constructionDefault={row.constructionDefault}
												saleDefault={row.saleDefault} constructionSetter={row.constructionSetter}
												saleSetter={row.saleSetter} icon={row.icon}
											/>)
									})
								}
              </div>
            </CardContent>
          </Card>

          {/* Земля и доп расходы */}
          <Card className="bg-zinc-950 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-lg text-zinc-200">Земля и дополнительные расходы</CardTitle>
            </CardHeader>

            <CardContent className="flex flex-col gap-y-4">
							{/* Стоимость земли */}
              <div className="flex gap-x-6 justify-between">
								<label className="text-sm text-zinc-400">Стоимость земельного участка</label>
								<div className="relative">
									<Input
										type="number"
										defaultValue={ landCost }
										className="bg-zinc-900 border-zinc-800 text-zinc-100 pr-8"
										onChange={ (ev) => setLandCost(ev.currentTarget.valueAsNumber) }
									/>
									<span className="absolute right-3 top-2 text-zinc-500 text-sm">
										{ ZodAssumptions.shape.currency.meta()![currency]!.Sign }
									</span>
                </div>
              </div>

							{/* Дополнительные расходы */}
							<div className="flex flex-col gap-y-4">
								<div className="flex gap-x-6 justify-between">
									<label className="self-center  text-zinc-400">Дополнительные расходы</label>
									<Button
										onClick={ () => setAdditionalCosts([...additionalCosts, {name: "", amount: Number.NaN}]) }
									>
										Добавить
									</Button>
								</div>

									{ additionalCosts.map((val, idx) => {
										return (
											<form key={idx} className="flex gap-x-6 justify-between">
												<Input
													placeholder="Тип расходов"
													defaultValue={ val.name.length === 0 ? undefined : val.name }
													onChange={ (ev) => additionalCosts[idx]!.name = ev.currentTarget.value }
												/>
												<Input
													type="number"
													placeholder="Значение"
													defaultValue={ Number.isNaN(val.amount) ? undefined : val.amount }
													onChange={ (ev) => {
														additionalCosts[idx]!.amount = ev.currentTarget.valueAsNumber
														setAdditionalCostsSum(
															additionalCosts
															.filter(el => !Number.isNaN(el.amount))
															.map(val => val.amount)
															.reduce((prv, crt) => prv + crt, 0)
														)
													} }
												/>
											</form>
										)
									})}
							</div>

              <p className="text-xs text-zinc-500 mt-4">Проектирование, благоустройство и инфраструктура. Земля учитывается отдельной строкой.</p>
            </CardContent>
          </Card>

          {/* Распределение по годам */}
          <Card className="bg-zinc-950 border-zinc-800">
						{/* Селектор */}
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg text-zinc-200">Распределение по периодам</CardTitle>
              <div className="flex items-center gap-2">
                <span className="text-sm text-zinc-400">Срок проекта</span>
                <Select
									defaultValue={ periodType }
									onValueChange={ (val) => {
										setPeriodType(val)
									} }
								>
                  <SelectTrigger className="w-fit bg-zinc-900 border-zinc-800 text-zinc-100 h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
										{
											Object.entries(ZodSchedule.shape.periodType.enum)
												.map(([k, v], i) => {
													const meta = ZodSchedule.shape.periodType.meta()!

													return (
														<SelectItem key={i} value={ k } >{ meta[k]!.Value }</SelectItem>
													)
												})
										}
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>

						{/* Распределение */}
            <CardContent>
              <div className="w-full text-sm">
                <div className="grid grid-cols-3 py-2 border-b border-zinc-800 text-zinc-500 font-medium">
                  <div>Период</div>
                  <div className="text-center">Доля затрат</div>
                  <div className="text-center">Доля поступлений</div>
                </div>
                {periods.map((row, i) => (
                  <form key={i} className="grid grid-cols-3 py-3 border-b border-zinc-800/50 items-center">
                    <div className="text-zinc-300">
											{ ZodSchedule.shape.periodType.meta()![periodType]!.Singular } {i + 1}
										</div>

                    <div className="px-4">
											<Input
												type="number"
												defaultValue={Number.isNaN(row.costShare) ? undefined : row.costShare}
												min={ 0 }
												max={ 100 }
												placeholder="0%"
												className="bg-zinc-900 border-zinc-800 text-zinc-100 text-center h-8"
												onChange={ (ev) => {
													periods[i]!.costShare = ev.currentTarget.valueAsNumber
													setCostShareSum(periods
														.filter(el => !Number.isNaN(el.costShare))
														.map((val) => val.costShare)
														.reduce((pr, crt) => pr + crt, 0)
													)
												} }
											/>
										</div>

                    <div className="px-4">
											<Input
												type="number"
												defaultValue={Number.isNaN(row.revenueShare) ? undefined : row.revenueShare}
												min={ 0 }
												max={ 100 }
												placeholder="0%"
												className="bg-zinc-900 border-zinc-800 text-zinc-100 text-center h-8"
												onChange={ (ev) => {
													periods[i]!.revenueShare = ev.currentTarget.valueAsNumber
													setRevenueShareSum(periods
														.filter(el => !Number.isNaN(el.revenueShare))
														.map((val) => val.revenueShare)
														.reduce((pr, crt) => pr + crt, 0)
													)
												} }
											/>
										</div>
                  </form>
                ))}

								<div className="grid grid-cols-3 py-3 items-center font-medium">
									<span className="text-zinc-200">Итого</span>
									<span className="text-center text-zinc-200">
										{ costShareSum }	%
									</span>
									<span className="text-center text-zinc-200">
										{ revenueShareSum }	%
									</span>

								</div>
              </div>

              <div className="flex justify-between items-center gap-2 text-sm text-zinc-500 mt-4">
								<span className="flex items-center gap-2 text-zinc-300">
									{
										costShareSum === 100 && revenueShareSum === 100
										? <CircleCheck className="w-4 h-4 text-green-300" />
										: <CircleX className="w-4 h-4 text-red-500" />
									}
									Затраты и поступления распределены на 100%
								</span>
								<Button onClick={ () => {
									setPeriods([...periods, { year: periods.length + 1, costShare: Number.NaN, revenueShare: Number.NaN }])
								} }>
									Добавить
								</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Сводка модели */}
        <div>
          <Card className="bg-zinc-900 border-zinc-800 sticky top-2.5">
            <CardHeader>
              <CardTitle className="text-lg text-zinc-200">Сводка модели</CardTitle>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-zinc-400">
                  <span>Общие затраты</span>
                  <span className="text-zinc-100 font-medium">
										{ (totalCost / 1_000_000).toFixed(2) } млн { ZodAssumptions.shape.currency.meta()![currency]!.Sign }
									</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Выручка</span>
                  <span className="text-zinc-100 font-medium">
										{ (totalRevenue / 1_000_000).toFixed(2) } млн { ZodAssumptions.shape.currency.meta()![currency]!.Sign }
									</span>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-800">
                <span className="text-sm text-zinc-400 mb-1 block">
									Прибыль проекта
								</span>
                <span className="text-3xl font-bold text-zinc-100">
									{ ((totalRevenue - totalCost) / 1_000_000).toFixed(2) } млн { ZodAssumptions.shape.currency.meta()![currency]!.Sign }
								</span>
              </div>

              <div className="space-y-3 text-sm pt-4 border-t border-zinc-800">
                <div className="flex justify-between text-zinc-400">
                  <span>Возврат инвестиций</span>
                  <span className="text-zinc-100 font-medium">
										{ ((totalRevenue - totalCost) / (totalCost === 0 ? 1 : totalCost) * 100).toFixed(2) } %
									</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Рентабельность продаж</span>
                  <span className="text-zinc-100 font-medium">
										{ ((totalRevenue - totalCost) / (totalRevenue === 0 ? 1 : totalRevenue) * 100).toFixed(2) } %
									</span>
                </div>
              </div>

              <Button
								className="w-full bg-orange-500 hover:bg-orange-600 text-white gap-2 mt-4"
								onClick={ onCalculateClicked }
							>
                Рассчитать модель <ArrowRight className="w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex justify-between items-center pt-8 border-t border-zinc-800 mt-8">
        <Button
					variant="outline"
					className="text-zinc-400 gap-2 hover:text-zinc-100"
					onClick={ onToInitialDataClicked }
				>
          <ArrowLeft className="w-4 h-4" />
					Исходные данные
        </Button>

        <Button
					className="bg-orange-500 hover:bg-orange-600 text-white gap-2"
					onClick={ onToResultsClicked }
				>
          Показать результаты
					<ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
