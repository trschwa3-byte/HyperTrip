import type { SearchCriteria, ScoredTrip, TripOption } from "./types";

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export function calculateCpp(trip: TripOption): number {
  return ((trip.flight.cashFare - trip.flight.awardFees) / trip.flight.pointsRequired) * 100;
}

export function calculateHotelNetCost(trip: TripOption): number {
  return Math.max(trip.hotel.nightlyRate * trip.hotel.nights - trip.hotel.estimatedFhrBenefits, 0);
}

export function scoreTrip(trip: TripOption, criteria: SearchCriteria): ScoredTrip {
  const cpp = calculateCpp(trip);
  const hotelNetCost = calculateHotelNetCost(trip);
  const rentalCarCost = criteria.includeHertz ? trip.rentalCar?.estimatedCost ?? 0 : 0;
  const totalCashCost = trip.flight.awardFees + hotelNetCost + rentalCarCost;

  const cppPoints = clamp((cpp / 2.2) * 35, 0, 35);
  const fitPoints = trip.destination.tripStyles.includes(criteria.tripStyle)
    ? clamp((trip.destination.fitScore / 100) * 15, 0, 15)
    : clamp((trip.destination.fitScore / 100) * 7, 0, 7);
  const seasonalityPoints = clamp((trip.destination.seasonalityScore / 100) * 10, 0, 10);

  let tripScore = 50 + cppPoints + fitPoints + seasonalityPoints;

  if (trip.flight.direct) tripScore += 8;
  if (trip.flight.flightTimeHours > criteria.maxFlightHours) tripScore -= 8;
  if (totalCashCost > criteria.cashBudget) tripScore -= 25;
  if (trip.flight.awardFees > 150) tripScore -= 10;

  return {
    ...trip,
    cpp,
    hotelNetCost,
    rentalCarCost,
    totalCashCost,
    tripScore: Math.round(clamp(tripScore, 0, 100)),
  };
}
