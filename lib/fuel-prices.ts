/**
 * MBIE's national average board prices (NZD a litre, provisional) for its latest week, and the road
 * user charge for a light diesel vehicle (RUC type 1, up to 3,500 kg, Road User Charges (Rates)
 * Regulations 2015, Schedule 1). Update the figures and the date together. The fuel cost calculator
 * (lib/tools.ts) and the fuel cost guide's price table (lib/content/costs.ts) read them from here, so
 * those numbers change in every language without a translation batch. Guide sentences that quote a
 * price or a week (fuel cost, fuel apps, money-saving apps, RUC, campervan hire, working holiday
 * budget) still carry the figures as text: update them and their translations at the same time.
 * Source: weekly-table.csv on MBIE's weekly fuel price monitoring page, variable "Board price".
 * readOn is the day the CSV was read.
 */
export const fuelPrices = { week: "2026-12-11", readOn: "2026-12-28", regular: 2.95, premium: 3.14, diesel: 2.73, rucPer1000: 76 } as const;

/** Petrol cost of a trip at the current regular 91 board price, to the cent. */
export const petrolCost = (km: number, litresPer100: number) =>
  Math.round(((km * litresPer100) / 100) * fuelPrices.regular * 100) / 100;
