// Carbon emission factors (kg CO2 per rupee spent)

const EMISSION_FACTORS = {
  electricity: 0.002,
  broadband: 0.001,
  gas: 0.0016,

  food: 0.5,
  transport: 1.2,
  shopping: 0.3,
  utilities: 0.8,
  entertainment: 0.2,
  other: 0.4,
};


// Calculate carbon emission for a transaction
export function calculateCarbonEmission(amount, category) {

  const factor = EMISSION_FACTORS[category] || EMISSION_FACTORS.other;

  return parseFloat((amount * factor).toFixed(2));

}


// Total carbon emissions
export function getTotalEmissions(transactions) {

  return parseFloat(

    transactions.reduce((sum, t) => {
      return sum + (t.carbonEmission || 0);
    }, 0)

    .toFixed(2)

  );

}


// Carbon emissions grouped by category
export function getEmissionsByCategory(transactions) {

  const byCategory = {};

  transactions.forEach((t) => {

    const category = t.category || "other";

    if (!byCategory[category]) {
      byCategory[category] = 0;
    }

    byCategory[category] += t.carbonEmission || 0;

  });

  return Object.entries(byCategory).map(([category, emission]) => ({
    category,
    emission: parseFloat(emission.toFixed(2)),
  }));

}