import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import React, { createContext, useContext, useState } from "react";
import type { FinancialModelInput, Quantites } from "@/types";

import logo from "@/logo.svg";
import { useNavigate } from "react-router";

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
	const [disabled, setDisabled] = useState(true);
	const [file, setFile] = useState<File | undefined>(undefined)
	const model = useContext(SharedModel)
	const nav = useNavigate()

	function onReportUpload(event: React.ChangeEvent<HTMLInputElement>) {
		console.log(`Upload ${event.target.files?.item(0)?.name}`);

		setFile(event.currentTarget.files![0])
		setDisabled(false);
	}

	async function submitFileUpload(ev: React.SubmitEvent<HTMLFormElement>) {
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

	return (
		<div className="flex flex-col h-screen items-center container mx-auto p-8 text-center relative z-10">
      <div className="flex justify-center items-center gap-8 mb-8">
        <img
          src={logo}
          alt="Bun Logo"
          className="h-36 p-6 transition-all duration-300 hover:drop-shadow-[0_0_2em_#646cffaa] scale-120"
        />
      </div>
      <Card className="w-[40%]">
        <CardHeader className="gap-4">
          <CardTitle className="text-3xl font-bold text-primary">Финансовая модель</CardTitle>
          <CardDescription>
            Загрузите файл ТЭП концепции (JSON) для начала
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
						className="flex gap-4"
						onSubmit={ (ev) => {
							submitFileUpload(ev)
						} }
					>
            <Input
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
							disabled={ disabled }
						>
              Продолжить
            </Button>
          </form>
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
