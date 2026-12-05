import { RussianRuble } from "lucide-react";
import * as zod from "zod/v4";

export const ZodPeriod = zod.object({
	year: zod.number().min(0),
	costShare: zod.number().min(0).max(1),
	revenueShare: zod.number().min(0).max(1)
})

export const ZodSchedule = zod.object({
	periodType: zod.enum(["year", "three_years", "five_years"]).meta({
		year: {
			Value: 1,
			Name: "1 год"
		},
		three_years: {
			Value: 3,
			Name: "3 года"
		},
		five_years: {
			Value: 5,
			Name: "5 лет"
		}
	}),
	periods: zod.array(ZodPeriod)
})

export const ZodAdditionalCost = zod.object({
	name: zod.string().min(1),
	amount: zod.number().min(0)
})

export const ZodQuantites = zod.object({
	residentialSaleArea: zod.number().min(0).meta({
		Name: "Площадь жилой застройки",
		Unit: "м²"
	}),
	residentialConstructionArea: zod.number().min(0).meta({
		Name: "Строительная жилая площадь",
		Unit: "м²"
	}),
	commercialSaleArea: zod.number().min(0).meta({
		Name: "Площадь коммерческой застройки",
		Unit: "м²"
	}),
	commercialConstructionArea: zod.number().min(0).meta({
		Name: "Строительная коммерческая площадь",
		Unit: "м²"
	}),
	parkingSaleSpaces: zod.int().min(0).meta({
		Name: "Парковочные места",
		Unit: "мест"
	}),
	parkingConstructionSpaces: zod.int().min(0).meta({
		Name: "Строительные парковочные места",
		Unit: "мест"
	})
})

export const ZodAssumptions = zod.object({
	currency: zod.enum(["RUB"]).meta({
		RUB: {
			Icon: RussianRuble,
			Sign: "₽"
		}
	}),
	residentialConstructionCostPerSqm: zod.number().min(0),
	commercialConstructionCostPerSqm: zod.number().min(0),
	parkingConstructionCostPerSpace: zod.number().min(0),
	residentialSalePricePerSqm: zod.number().min(0),
	commercialSalePricePerSqm: zod.number().min(0),
	parkingSalePricePerSpace: zod.number().min(0),
	landCost: zod.number().min(0),
	additionalCosts: zod.array(ZodAdditionalCost)
})

export const ZodFinancialModelInput = zod.object({
	quantities: ZodQuantites,
	assumptions: ZodAssumptions,
	schedule: ZodSchedule
})
