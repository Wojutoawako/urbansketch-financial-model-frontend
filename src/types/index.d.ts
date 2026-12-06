import { FinancialModelInputCodec, ZodAdditionalCost, ZodAssumptions, ZodFinancialModelInput, ZodPeriod, ZodQuantites, ZodSchedule } from "@/types/zod";
import { input } from "zod/v4-mini";

export declare type FinancialModelInput = input<typeof ZodFinancialModelInput>

export declare type Quantites = input<typeof ZodQuantites>

export declare type Assumptions = input<typeof ZodAssumptions>

export declare type Schedule = input<typeof ZodSchedule>

export declare type AdditionalCost = input<typeof ZodAdditionalCost>

export declare type Period = input<typeof ZodPeriod>

export declare enum Currency {
	RUB
}

export declare enum PeriodType {
	year
}

export interface Results {
	calculationVersion: string
	calculatedAt: string
	costs: {
		residential: number
		commercial: number
		parking: number
		additional: number
		total: number
	}
	revenue: {
		residential: number
		commercial: number
		parking: number
		total: number
	}
	profit: number
	roiPercent: number
	salesMarginPercent: number
	peakFundingRequirement: number
	cashFlows: {
		year: number
		costs: number
		revenue: number
		net: number
		cumulative: number
	}[]
}
