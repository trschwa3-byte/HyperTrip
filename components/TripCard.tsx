import type { ScoredTrip } from "../lib/types";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const points = new Intl.NumberFormat("en-US");

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date(`${date}T12:00:00Z`));
}

function redemptionBadge(cpp: number) {
  if (cpp > 1.8) return { label: "Strong Redemption", className: "bg-emerald-100 text-emerald-700 ring-emerald-200" };
  if (cpp >= 1.2) return { label: "Good Redemption", className: "bg-sky-100 text-sky-700 ring-sky-200" };
  return { label: "Weak Redemption", className: "bg-amber-100 text-amber-700 ring-amber-200" };
}

export function TripCard({ trip, rank, includeHertz }: { trip: ScoredTrip; rank: number; includeHertz: boolean }) {
  const badge = redemptionBadge(trip.cpp);

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl">
      <div className="border-b border-slate-100 bg-gradient-to-r from-slate-950 via-slate-900 to-sky-900 p-5 text-white sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-white/15 px-3 py-1 text-sm font-bold ring-1 ring-white/20">#{rank}</span>
              <span className={`rounded-full px-3 py-1 text-sm font-bold ring-1 ${badge.className}`}>{badge.label}</span>
              <span className="rounded-full bg-white/15 px-3 py-1 text-sm font-semibold ring-1 ring-white/20">
                {trip.flight.direct ? "Direct" : "Connection"}
              </span>
            </div>
            <h3 className="text-2xl font-black sm:text-3xl">
              {trip.destinationCity} <span className="text-sky-200">({trip.destinationAirport})</span>
            </h3>
            <p className="mt-2 text-sm text-slate-200">
              {formatDate(trip.dates.depart)} → {formatDate(trip.dates.return)} · {trip.flight.program}
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 p-4 text-center ring-1 ring-white/15">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-200">Score</p>
            <p className="text-4xl font-black">{trip.tripScore}</p>
            <p className="text-sm text-slate-200">out of 100</p>
          </div>
        </div>
      </div>

      <div className="grid gap-5 p-5 sm:p-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Metric label="Points required" value={`${points.format(trip.flight.pointsRequired)} pts`} />
            <Metric label="Award taxes/fees" value={currency.format(trip.flight.awardFees)} />
            <Metric label="Comparable cash fare" value={currency.format(trip.flight.cashFare)} />
            <Metric label="Cents per point" value={`${trip.cpp.toFixed(2)}¢`} />
            <Metric label="Flight duration" value={`${trip.flight.flightTimeHours.toFixed(1)} hrs`} />
            <Metric label="Hotel nightly price" value={currency.format(trip.hotel.nightlyRate)} />
            <Metric label="FHR benefit value" value={trip.hotel.isFhr ? currency.format(trip.hotel.estimatedFhrBenefits) : "Not FHR"} />
            <Metric label="Hotel net cost" value={currency.format(trip.hotelNetCost)} />
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <h4 className="font-bold text-slate-950">Why this trip is good</h4>
            <p className="mt-2 text-sm leading-6 text-slate-600">{trip.destination.whyGood}</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h4 className="font-bold text-slate-950">Seasonality notes</h4>
              <p className="mt-2 text-sm leading-6 text-slate-600">{trip.destination.notes}</p>
            </div>
            <div>
              <h4 className="font-bold text-slate-950">Top nearby activities</h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {trip.destination.activities.map((activity) => (
                  <span key={activity} className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                    {activity}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <aside className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
          <h4 className="text-lg font-black text-slate-950">Cash stack</h4>
          <div className="mt-4 space-y-3 text-sm">
            <CostRow label="Award taxes and fees" value={trip.flight.awardFees} />
            <CostRow label={`${trip.hotel.name} net hotel cost`} value={trip.hotelNetCost} />
            <CostRow
              label={includeHertz && trip.rentalCar ? `${trip.rentalCar.company} rental car estimate` : "Hertz rental car not included"}
              value={trip.rentalCarCost}
              muted={!includeHertz || !trip.rentalCarCost}
            />
          </div>
          <div className="mt-5 rounded-2xl bg-white p-4 ring-1 ring-slate-200">
            <p className="text-sm font-semibold text-slate-500">Total out-of-pocket cash</p>
            <p className="mt-1 text-3xl font-black text-slate-950">{currency.format(trip.totalCashCost)}</p>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 text-center">
            <Metric label="Destination fit" value={`${trip.destination.fitScore}/100`} />
            <Metric label="Seasonality" value={`${trip.destination.seasonalityScore}/100`} />
          </div>
        </aside>
      </div>
    </article>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 font-black text-slate-950">{value}</p>
    </div>
  );
}

function CostRow({ label, value, muted = false }: { label: string; value: number; muted?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3 last:border-0">
      <span className={muted ? "text-slate-400" : "text-slate-600"}>{label}</span>
      <span className="font-bold text-slate-950">{currency.format(value)}</span>
    </div>
  );
}
