import { destinations } from '../data/destinations';
import { packages } from '../data/packages';
import { baseChecklist, familyAddons, internationalAddons, seniorAddons } from '../data/checklist';

export const currency = (value) => `₹${Math.round(value).toLocaleString('en-IN')}`;

export function scoreDestinations(form) {
  const totalTravellers = Number(form.adults) + Number(form.children) + Number(form.seniors);
  const budgetPerPerson = Number(form.budget || 0) / Math.max(1, totalTravellers);

  return destinations
    .map((d) => {
      const comfortTarget = d.budgetPerPerson[form.travelStyle || 'comfort'];
      const budgetFit = Math.max(0, 100 - Math.abs(budgetPerPerson - comfortTarget) / comfortTarget * 100);
      const familyFit = Number(form.children) > 0 ? d.familyScore * 10 : 75;
      const seniorFit = Number(form.seniors) > 0 ? d.seniorScore * 10 : 75;
      const durationFit = Math.max(20, 100 - Math.abs(Number(form.days) - d.idealDays) * 15);
      const tripTypeFit = form.tripType === 'Any' || d.type === form.tripType ? 100 : 55;
      const finalScore = budgetFit * 0.3 + familyFit * 0.2 + seniorFit * 0.15 + durationFit * 0.2 + tripTypeFit * 0.15;
      return { ...d, finalScore: Math.round(finalScore) };
    })
    .sort((a, b) => b.finalScore - a.finalScore);
}

export function getSelectedDestination(form, scored) {
  if (form.destination && form.destination !== 'auto') {
    return destinations.find((d) => d.id === form.destination) || scored[0];
  }
  return scored[0];
}

export function buildBudget(destination, form) {
  const travellers = Number(form.adults) + Number(form.children) + Number(form.seniors);
  const basePerPerson = destination.budgetPerPerson[form.travelStyle || 'comfort'];
  const hotelShare = basePerPerson * 0.35 * travellers;
  const travelShare = destination.type === 'International' ? basePerPerson * 0.3 * travellers : basePerPerson * 0.2 * travellers;
  const activityShare = basePerPerson * 0.12 * travellers;
  const foodShare = basePerPerson * 0.15 * travellers;
  const docsShare = destination.type === 'International' ? 15000 * travellers : 2000 * travellers;
  const reserve = basePerPerson * 0.08 * travellers;
  const total = hotelShare + travelShare + activityShare + foodShare + docsShare + reserve;

  return {
    hotel: hotelShare,
    transport: travelShare,
    activities: activityShare,
    food: foodShare,
    docsVisaForex: docsShare,
    reserve,
    total,
    withinBudget: Number(form.budget) >= total,
    variance: Number(form.budget) - total,
  };
}

export function buildItinerary(destination, form) {
  const days = Number(form.days);
  const baseActivities = destination.attractions;
  const paceText = Number(form.seniors) > 0 ? 'Keep the pace relaxed with longer breaks.' : Number(form.children) > 0 ? 'Add flexible rest windows for family comfort.' : 'Moderate sightseeing pace with optional add-ons.';

  return Array.from({ length: days }, (_, index) => {
    const attraction = baseActivities[index % baseActivities.length];
    if (index === 0) {
      return {
        day: index + 1,
        theme: 'Arrival and easy start',
        morning: 'Arrive, check in, and settle down.',
        afternoon: `Light local exploration near hotel. ${paceText}`,
        evening: `Sunset / local food experience around ${destination.name}.`,
        spend: 'Low-Medium',
      };
    }
    if (index === days - 1) {
      return {
        day: index + 1,
        theme: 'Wrap-up and departure',
        morning: 'Souvenir stop or relaxed breakfast.',
        afternoon: 'Buffer for transfer, checkout, and airport/railway travel.',
        evening: 'Return journey.',
        spend: 'Low',
      };
    }

    return {
      day: index + 1,
      theme: attraction,
      morning: `Visit ${attraction} with priority booking if required.`,
      afternoon: Number(form.tripMode === 'Business')
        ? 'Keep a professional meeting slot / work block before leisure.'
        : 'Lunch and curated local exploration nearby.',
      evening: Number(form.children) > 0
        ? 'Family-friendly evening activity and early rest.'
        : 'Free time, shopping, or premium optional experience.',
      spend: 'Medium',
    };
  });
}

export function getPackageOptions(destination, form) {
  const travellers = Number(form.adults) + Number(form.children) + Number(form.seniors);
  return packages
    .filter((p) => p.destinationId === destination.id)
    .map((p) => ({
      ...p,
      totalCost: p.pricePerPerson * travellers,
      valueScore: Math.round(
        (form.packagePreference === 'Guided' ? 20 : 10) +
          (p.visaSupport ? 20 : 5) +
          (p.forexSupport ? 15 : 5) +
          (p.guidedLevel === 'High' ? 20 : p.guidedLevel === 'Medium' ? 15 : 8) +
          (p.pricePerPerson < destination.budgetPerPerson.comfort ? 20 : 12)
      ),
    }))
    .sort((a, b) => b.valueScore - a.valueScore);
}

export function buildChecklist(destination, form) {
  const docs = [...baseChecklist.docs];
  if (destination.type === 'International') docs.push(...internationalAddons);
  if (Number(form.children) > 0) docs.push(...familyAddons);
  if (Number(form.seniors) > 0) docs.push(...seniorAddons);

  return {
    docs,
    money: [...baseChecklist.money, destination.forexNeeded ? 'Check forex rate and prepaid card' : 'Carry local transport cash buffer'],
    health: [...baseChecklist.health],
    electronics: [...baseChecklist.electronics],
    travelDay: [...baseChecklist.travelDay],
  };
}

export function buildSummaryText(destination, form, budget, topPackage) {
  const mode = form.packagePreference === 'Guided' && topPackage ? `${topPackage.operator} package leaning` : form.packagePreference;
  return `Destination: ${destination.name}\nTrip type: ${destination.type}\nTravellers: ${form.adults} adults, ${form.children} children, ${form.seniors} seniors\nBudget entered: ${currency(form.budget)}\nEstimated trip cost: ${currency(budget.total)}\nRecommended planning mode: ${mode}\nVisa complexity: ${destination.visaComplexity}\nBest months: ${destination.bestMonths}`;
}
