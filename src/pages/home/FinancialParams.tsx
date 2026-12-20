import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, ArrowLeft, Building2, Store, Car, CircleCheck, CircleX } from "lucide-react";
import { useState } from "react";
import { type Period, type AdditionalCost } from "@/types";
import { ZodAssumptions, ZodFinancialModelInput, ZodSchedule } from "@/types/zod";
import { useSharedModel } from "../Startup";
import { useActiveTab } from "@/components/layout/Sidebar";
import { useResults } from "@/App";
import { useDebouncedAsyncEffect } from "rooks";

function ConstructionAndSalesParams({title, constructionDefault,
	saleDefault, constructionSetter, saleSetter, icon}) {
	return (<div className="grid grid-cols-[1fr_1fr_1fr] gap-4 items-center">
					<div className="flex items-center gap-2 text-sm text-primary">
						{ icon }
						<span>{ title }</span>
						<span className="text-xs text-muted">за 1 м²</span>
					</div>

					<Input
						type="number"
						defaultValue={ constructionDefault }
						className="bg-input border-border text-primary"
						onChange={ (ev) => constructionSetter(ev.currentTarget.valueAsNumber) }
					/>

					<Input
						type="number"
						defaultValue={ saleDefault }
						className="bg-input border-border text-primary"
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

	// Displayed values
	const [costShareSum, setCostShareSum] =
		useState(periods.map(el => el.costShare).reduce((prv, crt) => prv + crt))
	const [revenueShareSum, setRevenueShareSum] =
		useState(periods.map(el => el.revenueShare).reduce((prv, crt) => prv + crt))

	const [additionalCostsSum, setAdditionalCostsSum] = useState(0)

	// // Total cost cached
	// const totalCost = useMemo(() =>
	// 	residentialConstructionCostPerSqm * data.quantities.residentialConstructionArea
	// 		+ commercialConstructionCostPerSqm * data.quantities.commercialConstructionArea
	// 		+ parkingConstructionCostPerSpace * data.quantities.parkingConstructionSpaces
	// 		+ landCost
	// 		+ additionalCosts
	// 			.filter(el => !Number.isNaN(el.amount))
	// 			.map(val => val.amount)
	// 			.reduce((prv, crt) => prv + crt, 0)
	// , [residentialConstructionCostPerSqm, commercialConstructionCostPerSqm,
	// 	parkingConstructionCostPerSpace, landCost, additionalCostsSum])

	// // Total revenue cached
	// const totalRevenue = useMemo(() =>
	// 		residentialSalePricePerSqm * data.quantities.residentialSaleArea
	// 		+ commercialSalePricePerSqm * data.quantities.commercialSaleArea
	// 		+ parkingSalePricePerSpace * data.quantities.parkingSaleSpaces
	// , [residentialSalePricePerSqm, commercialSalePricePerSqm, parkingSalePricePerSpace])

	// Update shared model assumptions
	data.assumptions.additionalCosts = additionalCosts
	data.assumptions.commercialConstructionCostPerSqm = commercialConstructionCostPerSqm
	data.assumptions.commercialSalePricePerSqm = commercialSalePricePerSqm
	data.assumptions.landCost = landCost
	data.assumptions.residentialConstructionCostPerSqm = residentialConstructionCostPerSqm
	data.assumptions.residentialSalePricePerSqm = residentialSalePricePerSqm
	data.assumptions.additionalCosts = additionalCosts
	data.assumptions.parkingConstructionCostPerSpace = parkingConstructionCostPerSpace
	data.assumptions.parkingSalePricePerSpace = parkingSalePricePerSpace

	// Update shared model schedule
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

	const recalculateResult = async () => {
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

	const onToInitialDataClicked = () => {
		tab?.switchTab("initial")
	}

	const onToResultsClicked = () => {
		recalculateResult()
		tab?.switchTab("results")
	}

	useDebouncedAsyncEffect(recalculateResult,
		[
			residentialConstructionCostPerSqm, residentialSalePricePerSqm,
			commercialConstructionCostPerSqm, commercialSalePricePerSqm,
			parkingConstructionCostPerSpace, parkingSalePricePerSpace,
			currency, landCost, additionalCosts.map(el => el.amount).reduce((prv, crt) => prv + crt)
		],
	2000)

  return (
    <div className="p-8 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-primary mb-1">Финансовые параметры</h2>
          <p className="text-sm text-muted">Стоимость, цены продажи и график реализации</p>
        </div>

        <div className="text-xs text-accent bg-background px-3 py-1 rounded-full border border-accent">
          Валюта - { currency }
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Строительство и продажа */}
          <Card className="bg-background border-border">
            <CardHeader>
              <CardTitle className="text-lg text-primary">Строительство и продажа</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="grid grid-cols-[1fr_1fr_1fr] gap-4 mb-4 text-xs text-primary">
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
										saleSetter: setResidentialSalePricePerSqm, icon: <Building2 className="w-4 h-4 text-muted" />
									},
									{
										title: "Коммерция", constructionDefault: commercialConstructionCostPerSqm,
										saleDefault: commercialSalePricePerSqm, constructionSetter: setCommercialConstructionCostPerSqm,
										saleSetter: setCommercialSalePricePerSqm, icon: <Store className="w-4 h-4 text-muted" />
									},
									{
										title: "Парковки", constructionDefault: parkingConstructionCostPerSpace,
										saleDefault: parkingSalePricePerSpace, constructionSetter: setParkingConstructionCostPerSpace,
										saleSetter: setParkingSalePricePerSpace, icon: <Car className="w-4 h-4 text-muted" />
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
          <Card className="bg-background border-border">
            <CardHeader>
              <CardTitle className="text-lg text-primary">Земля и дополнительные расходы</CardTitle>
            </CardHeader>

            <CardContent className="flex flex-col gap-y-4">
							{/* Стоимость земли */}
              <div className="flex gap-x-6 justify-between items-center">
								<label className="text-muted">Стоимость земельного участка</label>
								<div className="relative">
									<Input
										type="number"
										defaultValue={ landCost }
										className="bg-input border-border text-primary pr-8"
										onChange={ (ev) => setLandCost(ev.currentTarget.valueAsNumber) }
									/>
									<span className="absolute right-3 top-2 text-muted text-sm">
										{ ZodAssumptions.shape.currency.meta()![currency]!.Sign }
									</span>
                </div>
              </div>

							{/* Дополнительные расходы */}
							<div className="flex flex-col gap-y-4">
								<div className="flex gap-x-6 justify-between items-center">
									<label className="text-muted">Дополнительные расходы</label>
									<Button
										variant={"outline"}
										className="hover:text-secondary"
										onClick={ () => setAdditionalCosts([...additionalCosts, {name: "", amount: Number.NaN}]) }
									>
										Добавить
									</Button>
								</div>

									{ additionalCosts.map((val, idx) => {
										return (
											<form key={idx} className="flex gap-x-6 justify-between">
												<Input
													className="bg-input text-primary placeholder:text-primary"
													placeholder="Тип расходов"
													defaultValue={ val.name.length === 0 ? undefined : val.name }
													onChange={ (ev) => additionalCosts[idx]!.name = ev.currentTarget.value }
												/>
												<Input
													className="bg-input text-primary placeholder:text-primary"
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
            </CardContent>
          </Card>

          {/* Распределение по годам */}
          <Card className="bg-background border-border">
						{/* Селектор */}
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg text-primary">Распределение по периодам</CardTitle>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted">Срок проекта</span>
                <Select
									defaultValue={ periodType }
									onValueChange={ (val) => {
										setPeriodType(val)
									} }
								>
                  <SelectTrigger className="w-fit bg-popover border-border text-primary h-8">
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
                <div className="grid grid-cols-3 py-2 border-b border-table-border text-muted font-medium">
                  <div>Период</div>
                  <div className="text-center">Доля затрат</div>
                  <div className="text-center">Доля поступлений</div>
                </div>
                {periods.map((row, i) => (
                  <form key={i} className="grid grid-cols-3 py-3 border-b border-border items-center">
                    <label className="text-primary">
											{ ZodSchedule.shape.periodType.meta()![periodType]!.Singular } {i + 1}
										</label>

                    <div className="px-4">
											<Input
												type="number"
												defaultValue={Number.isNaN(row.costShare) ? undefined : row.costShare}
												min={ 0 }
												max={ 100 }
												placeholder="0%"
												className="bg-input border-border text-primary text-center h-8"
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
												className="bg-input border-border text-primary text-center h-8"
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
									<span className="text-primary">Итого</span>
									<span className="text-center text-primary">
										{ costShareSum }	%
									</span>
									<span className="text-center text-primary">
										{ revenueShareSum }	%
									</span>

								</div>
              </div>

              <div className="flex justify-between items-center gap-2 text-sm mt-4">
								<span className="flex items-center gap-2 text-primary">
									{
										costShareSum === 100 && revenueShareSum === 100
										? <CircleCheck className="w-4 h-4 text-chart-2" />
										: <CircleX className="w-4 h-4 text-chart-1" />
									}
									Затраты и поступления распределены на 100%
								</span>
								<Button
									variant={"outline"}
									className="hover:text-secondary"
									onClick={ () => {
										setPeriods([...periods, { year: periods.length + 1, costShare: Number.NaN, revenueShare: Number.NaN }])
									} }
								>
									Добавить
								</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Сводка модели */}
        <div>
          <Card className="bg-background border-border sticky top-11">
            <CardHeader>
              <CardTitle className="text-lg text-primary">Сводка модели</CardTitle>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-muted">
                  <span>Общие затраты</span>
                  <span className="text-accent font-medium">
										{ ((results.results?.costs.total ?? 0) / ZodAssumptions.shape.currency.meta()![currency]!.Divider).toFixed(2) } млн { ZodAssumptions.shape.currency.meta()![currency]!.Sign }
									</span>
                </div>

                <div className="flex justify-between text-muted">
                  <span>Выручка</span>
                  <span className="text-accent font-medium">
										{ ((results.results?.revenue.total ?? 0) / ZodAssumptions.shape.currency.meta()![currency]!.Divider).toFixed(2) } млн { ZodAssumptions.shape.currency.meta()![currency]!.Sign }
									</span>
                </div>
              </div>

              <div className="pt-4 border-t border-border/1000">
                <span className="text-sm text-muted mb-1 block">
									Прибыль проекта
								</span>
                <span className="text-3xl font-bold text-accent">
									{ ((results.results?.profit ?? 0) / ZodAssumptions.shape.currency.meta()![currency]!.Divider).toFixed(2) } млн { ZodAssumptions.shape.currency.meta()![currency]!.Sign }
								</span>
              </div>

              <div className="space-y-3 text-sm pt-4 border-t border-border/1000">
                <div className="flex justify-between text-muted">
                  <span>Возврат инвестиций</span>
                  <span className="text-accent font-medium">
										{ (results.results?.roiPercent ?? 0).toFixed(2) } %
									</span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>Рентабельность продаж</span>
                  <span className="text-accent font-medium">
										{ (results.results?.salesMarginPercent ?? 0).toFixed(2) } %
									</span>
                </div>
              </div>

              <Button
								variant={"destructive"}
								className="w-full bg-accent hover:text-secondary gap-2 mt-4"
								onClick={ onToResultsClicked }
							>
                Показать результаты <ArrowRight className="w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      <footer className="flex justify-between items-center pt-8 border-t border-border mt-8">
        <Button
					variant="outline"
					className="text-muted gap-2 hover:text-secondary"
					onClick={ onToInitialDataClicked }
				>
          <ArrowLeft className="w-4 h-4" />
					Исходные данные
        </Button>

        <Button
					variant={"destructive"}
					className="bg-accent hover:text-secondary gap-2"
					onClick={ onToResultsClicked }
				>
          Показать результаты
					<ArrowRight className="w-4 h-4" />
        </Button>
      </footer>
    </div>
  );
}
