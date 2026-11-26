export interface FinancialModelInput {
	quantities: Quantites
	assumptions: Assumptions | undefined
	schedule: Schedule | undefined
}

export interface Quantites {
	residentialSaleArea: number
	residentialConstructionArea: number | undefined
	commercialSaleArea: number
	commercialConstructionArea: number | undefined
	parkingSaleSpaces: number
	parkingConstructionSpaces: number | undefined
}

export interface Assumptions {
	currency: string | Currency
	residentialConstructionCostPerSqm: number
	commercialConstructionCostPerSqm: number
	parkingConstructionCostPerSpace: number
	residentialSalePricePerSqm: number
	commercialSalePricePerSqm: number
	parkingSalePricePerSpace: number
	landCost: number
	additionalCosts: AdditionalCost[]
}

export interface Schedule {
	periodType: string | PeriodType
	periods: Period[]
}

export enum Currency {
	RUB
}

export enum PeriodType {
	year
}

export interface AdditionalCost {
	name: string
	amount: number
}

export interface Period {
	year: number
	costShare: number
	revenueShare: number
}
