import { Transaction } from '../types';

// Carbon emission factors (kg CO2 per dollar spent)
const EMISSION_FACTORS = {
  food: 0.5, // Restaurant/food
  transport: 1.2, // Taxi, rideshare, fuel
  shopping: 0.3, // Retail purchases
  utilities: 0.8, // Electricity, gas, water
  entertainment: 0.2, // Movies, events
  other: 0.4, // Default
};

export function calculateCarbonEmission(
  amount: number,
  category: Transaction['category']
): number {
  const factor = EMISSION_FACTORS[category];
  return parseFloat((amount * factor).toFixed(2));
}

export function getTotalEmissions(transactions: Transaction[]): number {
  return parseFloat(
    transactions
      .reduce((sum, t) => sum + t.carbonEmission, 0)
      .toFixed(2)
  );
}

export function getEmissionsByCategory(transactions: Transaction[]) {
  const byCategory: Record<string, number> = {};
  
  transactions.forEach((t) => {
    if (!byCategory[t.category]) {
      byCategory[t.category] = 0;
    }
    byCategory[t.category] += t.carbonEmission;
  });

  return Object.entries(byCategory).map(([category, emission]) => ({
    category,
    emission: parseFloat(emission.toFixed(2)),
  }));
}
