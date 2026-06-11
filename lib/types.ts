export type TripStyle = "hiking" | "skiing" | "beach" | "city" | "luxury" | "food";
export type DayOfWeek = "Sunday" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";

export type TripOption = {
  id: string;
  destinationCity: string;
  destinationAirport: string;
  dates: {
    depart: string;
    return: string;
  };
  flight: {
    program: string;
    pointsRequired: number;
    awardFees: number;
    cashFare: number;
    direct: boolean;
    flightTimeHours: number;
  };
  hotel: {
    name: string;
    nightlyRate: number;
    nights: number;
    estimatedFhrBenefits: number;
    isFhr: boolean;
  };
  rentalCar?: {
    company: "Hertz";
    estimatedCost: number;
  };
  destination: {
    tripStyles: TripStyle[];
    fitScore: number;
    seasonalityScore: number;
    whyGood: string;
    activities: string[];
    notes: string;
  };
};

export type SearchCriteria = {
  departureAirport: string;
  destinationAirport?: string;
  startDate?: string;
  endDate?: string;
  pointsBalance: number;
  cashBudget: number;
  maxFlightHours: number;
  departureDays: DayOfWeek[];
  returnDays: DayOfWeek[];
  directOnly: boolean;
  requireFhr: boolean;
  includeHertz: boolean;
  tripStyle: TripStyle;
};

export type ScoredTrip = TripOption & {
  cpp: number;
  hotelNetCost: number;
  rentalCarCost: number;
  totalCashCost: number;
  tripScore: number;
};
