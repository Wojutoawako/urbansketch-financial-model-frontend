import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import React, { createContext, useContext, useState } from "react";
import type { FinancialModelInput, Quantites } from "@/types";
import { useNavigate } from "react-router";
import { ZodQuantites } from "@/types/zod";
import { usePromise } from "rooks";
import { Copy, FilePen, Trash2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export interface Concept {
	Name: string
	Id: string
	Input: FinancialModelInput
}

// To be removed
const MockData = createContext<Concept[]>([
		{ Name: "Жилой квартал", Id: "01", Input: {
			quantities: {
				residentialSaleArea: 1000,
				// residentialConstructionArea: 0,
				commercialSaleArea: 200,
				// commercialConstructionArea: 0,
				parkingSaleSpaces: 20,
				// parkingConstructionSpaces: 0
			},
		}},
		{ Name: "Коммерческий фронт", Id: "02", Input: {
			quantities: {
				residentialSaleArea: 750,
				// residentialConstructionArea: 0,
				commercialSaleArea: 450,
				// commercialConstructionArea: 0,
				parkingSaleSpaces: 20,
				// parkingConstructionSpaces: 0
			},
		}},
	])

const SharedModel = createContext<FinancialModelInput>({
	quantities: {
		residentialConstructionArea: 0,
		residentialSaleArea: 0,
		commercialConstructionArea: 0,
		commercialSaleArea: 0,
		parkingConstructionSpaces: 0,
		parkingSaleSpaces: 0
	},
	assumptions: {
		currency: "RUB",
		commercialConstructionCostPerSqm: 0,
		commercialSalePricePerSqm: 0,
		residentialConstructionCostPerSqm: 0,
		residentialSalePricePerSqm: 0,
		parkingConstructionCostPerSpace: 0,
		parkingSalePricePerSpace: 0,
		landCost: 0,
		additionalCosts: []
	},
	schedule: {
		periodType: "year",
		periods: [{year: 1, costShare: 0, revenueShare: 0}]
	}
})

export function Startup() {
	const model = useContext(SharedModel)

	const [file, setFile] = useState<File | undefined>(undefined)
	const nav = useNavigate()

	const [residentialSaleArea, setResidentialSaleArea] = useState(0)
	const [residentialConstructionArea, setResidentialConstructionArea] = useState(0)
	const [commercialSaleArea, setCommercialSaleArea] = useState(0)
	const [commercialConstructionArea, setCommercialConstructionArea] = useState(0)
	const [parkingSaleSpaces, setParkingSaleSpaces] = useState(0)
	const [parkingConstructionSpaces, setParkingConstructionSpaces] = useState(0)

	const [fileSubmitDisabled, setFileSubmitDisabled] = useState(true);

	function onReportUpload(event: React.ChangeEvent<HTMLInputElement>) {
		console.log(`Upload ${event.target.files?.item(0)?.name}`);

		setFile(event.currentTarget.files![0])
		setFileSubmitDisabled(false);
	}

	const submitFileUpload = async (ev: React.SubmitEvent<HTMLFormElement>) => {
		ev.preventDefault()

		const fd = new FormData()
		fd.append("file", file!)

		const response = await fetch("http://localhost:5207/api/tep/import", {
			method: "POST",
			body: fd
		})

		if (response.status === 200) {
			const obj = JSON.parse(await response.text())

			model.quantities = Object.fromEntries(Object.entries(obj)
				.map(([k, v]) => {
					if (v === null) {
						return [k, 0]
					}
					return [k, v]
				})) as Quantites
		}

		nav("/home")
	}

	const submitForm = (ev: React.SubmitEvent<HTMLFormElement>) => {
		ev.preventDefault()

		model.quantities = {
			residentialSaleArea: residentialSaleArea,
			residentialConstructionArea: residentialConstructionArea,
			commercialSaleArea: commercialSaleArea,
			commercialConstructionArea: commercialConstructionArea,
			parkingSaleSpaces: parkingSaleSpaces,
			parkingConstructionSpaces: parkingConstructionSpaces
		}

		nav("/home")
	}

	// Models card
	const [models, setModels] = useState<any[] | undefined>(undefined)
	const [modelSearchValue, setModelSearchValue] = useState<string | undefined>(undefined)
	const [modelSortValue, setModelSortValue] = useState("name")

	const updateModels = async () => {
		const response = await fetch("http://localhost:5207/api/financial-models", {
			method: "GET"
		})

		if (response.ok) {
			setModels(JSON.parse(await response.text()))
		}
	}

	usePromise(updateModels)

	const onDeleteModelClicked = async (id: string) => {
		const response = await fetch(`http://localhost:5207/api/financial-models/${id}`, {
			method: "DELETE"
		})

		if (response.ok) {
			await updateModels()
		}
	}

	const toLocaleDateTimeString = (date: Date) => {
		return `${date.toLocaleDateString()}, ${date.toLocaleTimeString()}`
	}

	return (
		<div className="flex flex-col gap-4 h-screen items-center container mx-auto p-8 text-center relative z-10">
      <Card className="w-fit">
        <CardHeader className="gap-4">
          <CardTitle className="text-3xl font-bold text-primary">Финансовая модель</CardTitle>
          <CardDescription>
            Загрузите файл ТЭП концепции (JSON) или введите ТЭП вручную
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-wrap gap-4 justify-evenly">
					<Card className="flex-1 h-fit">
						<CardContent>
							<form
								className="flex gap-4"
								onSubmit={ (ev) => {
									submitFileUpload(ev)
								} }
							>
								<Input
									className="bg-input text-primary"
									name="file"
									type="file"
									accept=".json"
									title="Загрузите файл ТЭП концепции (.json) для начала"
									required
									onChange={ onReportUpload }
								/>

								<Button
									type="submit"
									variant="outline"
									className="hover:text-secondary"
									disabled={ fileSubmitDisabled }
								>
									Продолжить
								</Button>
							</form>
						</CardContent>
					</Card>

					<Card className="flex-1 h-fit">
						<CardContent>
							<form className="flex gap-4" onSubmit={ submitForm }>
								<div className="flex flex-wrap gap-4">
									<Input
										className="bg-input text-primary placeholder:text-primary"
										placeholder={`${ZodQuantites.shape.residentialSaleArea.meta()!.Name as string}, ${ZodQuantites.shape.residentialSaleArea.meta()!.Unit as string}`}
										type="number"
										onChange={ (ev) => setResidentialSaleArea(ev.currentTarget.valueAsNumber) }
									/>

									<Input
										className="bg-input text-primary placeholder:text-primary"
										placeholder={`${ZodQuantites.shape.residentialConstructionArea.meta()!.Name as string}, ${ZodQuantites.shape.residentialConstructionArea.meta()!.Unit as string}`}
										type="number"
										onChange={ (ev) => setResidentialConstructionArea(ev.currentTarget.valueAsNumber) }
									/>

									<Input
										className="bg-input text-primary placeholder:text-primary"
										placeholder={`${ZodQuantites.shape.commercialSaleArea.meta()!.Name as string}, ${ZodQuantites.shape.commercialSaleArea.meta()!.Unit as string}`}
										type="number"
										onChange={ (ev) => setCommercialSaleArea(ev.currentTarget.valueAsNumber) }
									/>

									<Input
										className="bg-input text-primary placeholder:text-primary"
										placeholder={`${ZodQuantites.shape.commercialConstructionArea.meta()!.Name as string}, ${ZodQuantites.shape.commercialConstructionArea.meta()!.Unit as string}`}
										type="number"
										onChange={ (ev) => setCommercialConstructionArea(ev.currentTarget.valueAsNumber) }
									/>

									<Input
										className="bg-input text-primary placeholder:text-primary"
										placeholder={`${ZodQuantites.shape.parkingSaleSpaces.meta()!.Name as string}, ${ZodQuantites.shape.parkingSaleSpaces.meta()!.Unit as string}`}
										type="number"
										onChange={ (ev) => setParkingSaleSpaces(ev.currentTarget.valueAsNumber) }
									/>

									<Input
										className="bg-input text-primary placeholder:text-primary"
										placeholder={`${ZodQuantites.shape.parkingConstructionSpaces.meta()!.Name as string}, ${ZodQuantites.shape.parkingConstructionSpaces.meta()!.Unit as string}`}
										type="number"
										onChange={ (ev) => setParkingConstructionSpaces(ev.currentTarget.valueAsNumber) }
									/>
								</div>

								<Button
									type="submit"
									variant="outline"
									className="hover:text-secondary"
								>
									Продолжить
								</Button>
							</form>
						</CardContent>
					</Card>
        </CardContent>
      </Card>

			{
				models?.length === 0 || models !== undefined
				&&
				// Saved models to load
				<Card className="flex flex-col w-full">
					<CardHeader className="flex self-center justify-between w-[96%] border-b">
						<CardTitle className="text-3xl font-bold text-primary">
							Сохранённые модели
						</CardTitle>

						<div className="flex gap-4">
							<Input
								placeholder="Поиск..."
								className="w-fit bg-input placeholder:text-primary"
								onChange={(ev) => setModelSearchValue(ev.currentTarget.value)}
							/>

							<Select onValueChange={setModelSortValue} defaultValue="name">
								<SelectTrigger>
									<SelectValue placeholder="Сортировка..." />
								</SelectTrigger>

								<SelectContent>
									<SelectItem value="update">
										По дате обновления
									</SelectItem>
									<SelectItem value="name">
										По названию
									</SelectItem>
									<SelectItem value="project">
										По проекту
									</SelectItem>
									<SelectItem value="profit">
										По прибыльности
									</SelectItem>
									<SelectItem value="roi">
										По возврату инвестиций
									</SelectItem>
								</SelectContent>
							</Select>
						</div>
					</CardHeader>

					<CardContent>
						{
							models
								?.sort((a, b) => {
									switch (modelSortValue) {
										case "project":
												return a.projectName > b.projectName ? 1 : -1
										case "name":
											return a.conceptName > b.conceptName ? 1 : -1
										case "update":
											return Date.parse(a.updatedAtUtc) > Date.parse(b.updatedAtUtc) ? 1 : -1
										case "profit":
											return 0
										case "name":
											return 0
										default:
											return 0;
									}
								})
								?.filter(el => {
									if (!modelSearchValue) {
										return true
									}

									const lowered = modelSearchValue!.toLowerCase()

									return (el.conceptName as string).includes(lowered)
										|| (el.projectName as string).includes(lowered)
										|| (el.name as string).includes(lowered)
										|| toLocaleDateTimeString(new Date(Date.parse(el.updatedAtUtc))).includes(lowered)
								})
								?.map((el) => {
									return (
										<div key={ el.id }
											className="
												flex
												gap-4
												justify-between
												items-center
												not-first:pt-4
												not-last:pb-4
												not-last:border-b
												not-last:border-border
											"
										>
											{/* Title & description */}
											<div className="flex flex-col items-start">
												<h1 className="text-lg font-bold">
													{ el.projectName } - { el.conceptName }
												</h1>
												<span className="text-muted">{ el.name }</span>
											</div>

											{/* Profits (placeholders used) */}
											<div className="flex flex-col items-start">
												<span className="text-muted">Прибыль</span>
												<span className="text-primary font-bold">100 млн. ₽</span>
											</div>

											{/* ROI (placeholders used) */}
											<div className="flex flex-col items-start">
												<span className="text-muted">ROI</span>
												<span className="text-primary font-bold">97 %</span>
											</div>

											{/* Last update time */}
											<div className="flex flex-col items-start">
												<span className="text-muted">Обновлено</span>
												<span className="text-primary">
													{ toLocaleDateTimeString(new Date(Date.parse(el.updatedAtUtc))) }
												</span>
											</div>

											{/* Control buttons */}
											<div className="flex gap-4">
												<Button
													variant={"destructive"}
													className="flex items-center gap-2 bg-accent text-secondary"
												>
													<FilePen className="size-4" />
													Открыть
												</Button>

												<Button
													variant={"outline"}
													className="
														flex
														items-center
														gap-2
														text-primary
														hover:text-secondary
													"
												>
													<Copy className="size-4" />
													Дублировать
												</Button>

												<Button
													size={"icon"}
													variant={"outline"}
													className="
														text-destructive
														border-destructive
														hover:bg-destructive
														hover:text-secondary
													"
													onClick={ () => onDeleteModelClicked(el.id) }
												>
													<Trash2 className="size-4" />
												</Button>
											</div>
										</div>
									)
								})
						}
					</CardContent>
				</Card>
			}
    </div>
	);
}

export function useMockData() {
	return useContext(MockData)
}

export function useSharedModel() {
	return useContext(SharedModel)
}
