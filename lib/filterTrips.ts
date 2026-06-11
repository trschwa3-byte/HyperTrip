import { mockTrips } from "./mockData";
import { scoreTrip } from "./scoring";
import type { DayOfWeek, SearchCriteria, ScoredTrip } from "./types";

const dayNames: DayOfWeek[] = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function getDayOfWeek(date: string): DayOfWeek {
  return dayNames[new Date(`${date}T12:00:00Z`).getUTCDay()];
}

function matchesSelectedDay(date: string, selectedDays: DayOfWeek[]): boolean {
  return selectedDays.length === 0 || selectedDays.includes(getDayOfWeek(date));
}

export function filterTrips(criteria: SearchCriteria): ScoredTrip[] {
  const destinationAirport = criteria.destinationAirport?.trim().toUpperCase();

  return mockTrips
    .filter((trip) => !destinationAirport || trip.destinationAirport === destinationAirport)
    .filter((trip) => matchesSelectedDay(trip.dates.depart, criteria.departureDays))
    .filter((trip) => matchesSelectedDay(trip.dates.return, criteria.returnDays))
    .filter((trip) => !criteria.directOnly || trip.flight.direct)
    .filter((trip) => !criteria.requireFhr || trip.hotel.isFhr)
    .filter((trip) => trip.flight.pointsRequired <= criteria.pointsBalance)
    .map((trip) => scoreTrip(trip, criteria))
    .sort((a, b) => b.tripScore - a.tripScore || b.cpp - a.cpp);
}
