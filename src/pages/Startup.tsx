import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import React, { createContext, useContext, useMemo, useState } from "react";
import type { FinancialModelInput, Quantites } from "@/types";

import logo from "@/logo.svg";
import { useNavigate } from "react-router";
import { ZodQuantites } from "@/types/zod";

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

	return (
		<div className="flex flex-col h-screen items-center container mx-auto p-8 text-center relative z-10">
      <Card className="w-fit">
        <CardHeader className="gap-4">
          <CardTitle className="text-3xl font-bold text-primary">Финансовая модель</CardTitle>
          <CardDescription>
            Загрузите файл ТЭП концепции (JSON) или введите ТЭП вручную
          </CardDescription>
        </CardHeader>

        <CardContent className="flex gap-x-4 justify-evenly">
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
								>
									Продолжить
								</Button>
							</form>
						</CardContent>
					</Card>
        </CardContent>
      </Card>
    </div>
	);
}

export function useMockData() {
	return useContext(MockData)
}

export function useSharedModel() {
	return useContext(SharedModel)
}
