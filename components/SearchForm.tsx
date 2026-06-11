"use client";

import type { DayOfWeek, SearchCriteria, TripStyle } from "../lib/types";

const tripStyles: TripStyle[] = ["hiking", "skiing", "beach", "city", "luxury", "food"];
const dayOptions: DayOfWeek[] = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

type SearchFormProps = {
  criteria: SearchCriteria;
  onChange: (criteria: SearchCriteria) => void;
};

export function SearchForm({ criteria, onChange }: SearchFormProps) {
  const updateField = <K extends keyof SearchCriteria>(field: K, value: SearchCriteria[K]) => {
    onChange({ ...criteria, [field]: value });
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-glow sm:p-6">
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">Trip scanner</p>
          <h2 className="text-2xl font-bold text-slate-950">Find your next Amex Platinum opportunity</h2>
        </div>
        <p className="max-w-xl text-sm text-slate-500">
          Mock-only MVP. No live award inventory, hotel, rental car, or Amex APIs are connected yet.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Departure airport</span>
          <input
            value={criteria.departureAirport}
            onChange={(event) => updateField("departureAirport", event.target.value.toUpperCase())}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
            placeholder="AUS"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Destination airport</span>
          <input
            value={criteria.destinationAirport ?? ""}
            onChange={(event) => updateField("destinationAirport", event.target.value.toUpperCase())}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
            placeholder="Optional, e.g. DEN"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Start date</span>
          <input
            type="date"
            value={criteria.startDate ?? ""}
            onChange={(event) => updateField("startDate", event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">End date</span>
          <input
            type="date"
            value={criteria.endDate ?? ""}
            onChange={(event) => updateField("endDate", event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Amex points balance</span>
          <input
            type="number"
            min={0}
            value={criteria.pointsBalance}
            onChange={(event) => updateField("pointsBalance", Number(event.target.value))}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Cash budget</span>
          <input
            type="number"
            min={0}
            value={criteria.cashBudget}
            onChange={(event) => updateField("cashBudget", Number(event.target.value))}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Max flight hours</span>
          <input
            type="number"
            min={1}
            step="0.5"
            value={criteria.maxFlightHours}
            onChange={(event) => updateField("maxFlightHours", Number(event.target.value))}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Trip style</span>
          <select
            value={criteria.tripStyle}
            onChange={(event) => updateField("tripStyle", event.target.value as TripStyle)}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold capitalize text-slate-900 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
          >
            {tripStyles.map((style) => (
              <option key={style} value={style}>
                {style}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <DayPicker
          label="Preferred departure days"
          helper="Leave blank to allow any day. Select Friday for weekend trips."
          selectedDays={criteria.departureDays}
          onChange={(days) => updateField("departureDays", days)}
        />
        <DayPicker
          label="Preferred return days"
          helper="Leave blank to allow any day. Select Sunday for short weekends."
          selectedDays={criteria.returnDays}
          onChange={(days) => updateField("returnDays", days)}
        />
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-3">
        <Toggle
          label="Direct flights only"
          checked={criteria.directOnly}
          onChange={(checked) => updateField("directOnly", checked)}
        />
        <Toggle label="Require FHR hotel" checked={criteria.requireFhr} onChange={(checked) => updateField("requireFhr", checked)} />
        <Toggle
          label="Include Hertz rental car"
          checked={criteria.includeHertz}
          onChange={(checked) => updateField("includeHertz", checked)}
        />
      </div>
    </section>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="h-5 w-5 accent-sky-600" />
    </label>
  );
}

function DayPicker({
  label,
  helper,
  selectedDays,
  onChange,
}: {
  label: string;
  helper: string;
  selectedDays: DayOfWeek[];
  onChange: (days: DayOfWeek[]) => void;
}) {
  const toggleDay = (day: DayOfWeek) => {
    onChange(selectedDays.includes(day) ? selectedDays.filter((selectedDay) => selectedDay !== day) : [...selectedDays, day]);
  };

  return (
    <fieldset aria-label={label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-slate-800">{label}</p>
          <p className="mt-1 text-xs leading-5 text-slate-500">{helper}</p>
        </div>
        {selectedDays.length > 0 ? (
          <button
            type="button"
            onClick={() => onChange([])}
            className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-500 ring-1 ring-slate-200 transition hover:text-slate-900"
          >
            Clear
          </button>
        ) : null}
      </div>
      <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-7">
        {dayOptions.map((day) => {
          const selected = selectedDays.includes(day);

          return (
            <button
              key={day}
              type="button"
              onClick={() => toggleDay(day)}
              aria-pressed={selected}
              className={
                selected
                  ? "rounded-xl bg-sky-600 px-2 py-2 text-xs font-black text-white shadow-sm"
                  : "rounded-xl bg-white px-2 py-2 text-xs font-bold text-slate-600 ring-1 ring-slate-200 transition hover:bg-sky-50 hover:text-sky-700"
              }
            >
              {day.slice(0, 3)}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
