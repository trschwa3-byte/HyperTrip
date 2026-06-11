"use client";

import { useMemo, useState } from "react";
import { SearchForm } from "../components/SearchForm";
import { TripCard } from "../components/TripCard";
import { filterTrips } from "../lib/filterTrips";
import type { SearchCriteria, ScoredTrip } from "../lib/types";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const defaultCriteria: SearchCriteria = {
  departureAirport: "AUS",
  destinationAirport: "",
  startDate: "",
  endDate: "",
  pointsBalance: 85000,
  cashBudget: 1800,
  maxFlightHours: 6,
  departureDays: [],
  returnDays: [],
  directOnly: false,
  requireFhr: false,
  includeHertz: true,
  tripStyle: "hiking",
};

export default function Home() {
  const [criteria, setCriteria] = useState<SearchCriteria>(defaultCriteria);
  const trips = useMemo(() => filterTrips(criteria), [criteria]);
  const summary = useMemo(() => getSummary(trips), [trips]);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#dbeafe,_transparent_32rem),linear-gradient(180deg,_#f8fafc_0%,_#eef6ff_100%)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-950 p-6 text-white shadow-glow sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <div className="mb-5 inline-flex rounded-full bg-sky-400/15 px-4 py-2 text-sm font-bold text-sky-200 ring-1 ring-sky-300/20">
                HyperTrip MVP · mock data only
              </div>
              <h1 className="max-w-4xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                Rank high-value trips for your Amex points before you book.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                Enter your points, cash comfort zone, route preferences, and travel style. HyperTrip scores demo packages using redemption value, hotel offsets, rental car cost, seasonality, and destination fit.
              </p>
            </div>
            <div className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/15">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-200">Current scope</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-200">
                <li>• Austin departures only in mock data</li>
                <li>• No database, auth, or real APIs</li>
                <li>• Use <code className="rounded bg-white/10 px-1.5 py-0.5">npm run dev</code> or <code className="rounded bg-white/10 px-1.5 py-0.5">npm start</code>, then open localhost</li>
              </ul>
            </div>
          </div>
        </header>

        <SearchForm criteria={criteria} onChange={setCriteria} />

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <SummaryCard label="Best cents per point" value={summary.bestCpp ? `${summary.bestCpp.cpp.toFixed(2)}¢` : "—"} detail={summary.bestCpp ? summary.bestCpp.destinationCity : "No match"} />
          <SummaryCard label="Cheapest cash out of pocket" value={summary.cheapest ? currency.format(summary.cheapest.totalCashCost) : "—"} detail={summary.cheapest ? summary.cheapest.destinationCity : "No match"} />
          <SummaryCard label="Highest overall score" value={summary.highest ? `${summary.highest.tripScore}/100` : "—"} detail={summary.highest ? summary.highest.destinationCity : "No match"} />
          <SummaryCard label="Matching trips" value={String(trips.length)} detail="Ranked by trip score" />
        </section>

        <section className="space-y-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-700">Ranked packages</p>
              <h2 className="text-3xl font-black text-slate-950">Best mock opportunities from {criteria.departureAirport || "AUS"}</h2>
            </div>
            <p className="text-sm text-slate-500">Rental car cost is {criteria.includeHertz ? "included" : "ignored"}; day filters match mock departure and return dates.</p>
          </div>

          {trips.length ? (
            <div className="space-y-5">
              {trips.map((trip, index) => (
                <TripCard key={trip.id} trip={trip} rank={index + 1} includeHertz={criteria.includeHertz} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <h3 className="text-2xl font-black text-slate-950">No matching trips</h3>
              <p className="mt-2 text-slate-500">Try raising your points balance or cash budget, clearing the destination airport, or turning off direct-only/FHR filters.</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function SummaryCard({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-3 text-3xl font-black text-slate-950">{value}</p>
      <p className="mt-1 text-sm font-medium text-sky-700">{detail}</p>
    </div>
  );
}

function getSummary(trips: ScoredTrip[]) {
  return {
    bestCpp: trips.reduce<ScoredTrip | undefined>((best, trip) => (!best || trip.cpp > best.cpp ? trip : best), undefined),
    cheapest: trips.reduce<ScoredTrip | undefined>((best, trip) => (!best || trip.totalCashCost < best.totalCashCost ? trip : best), undefined),
    highest: trips[0],
  };
}
