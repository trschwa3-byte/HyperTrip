import { mockTrips } from "./mockData";
import { scoreTrip } from "./scoring";
import type { SearchCriteria, ScoredTrip } from "./types";

export function filterTrips(criteria: SearchCriteria): ScoredTrip[] {
  const destinationAirport = criteria.destinationAirport?.trim().toUpperCase();

  return mockTrips
    .filter((trip) => !destinationAirport || trip.destinationAirport === destinationAirport)
    .filter((trip) => !criteria.directOnly || trip.flight.direct)
    .filter((trip) => !criteria.requireFhr || trip.hotel.isFhr)
    .filter((trip) => trip.flight.pointsRequired <= criteria.pointsBalance)
    .map((trip) => scoreTrip(trip, criteria))
    .sort((a, b) => b.tripScore - a.tripScore || b.cpp - a.cpp);
}
