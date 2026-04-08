export interface City {
  id: number;
  name: string;
  code: string;
  country: string;
}

export interface Airline {
  id: number;
  name: string;
  code: string;
  logo_url: string;
}

export interface Flight {
  id: number;
  flight_number: string;
  airline_id: number;
  origin_id: number;
  destination_id: number;
  departure_time: string;
  arrival_time: string;
  price: number;
  duration_minutes: number;
  capacity: number;
  available_seats: number;
  days_of_week: number[];
}

export interface FlightWithDetails extends Flight {
  airline_name: string;
  airline_code: string;
  origin_name: string;
  origin_code: string;
  destination_name: string;
  destination_code: string;
}

export interface SearchParams {
  origin: string;
  destination: string;
  date: string;
  returnDate?: string;
  passengers: number;
  tripType: 'one-way' | 'round-trip';
}

export interface SearchResult {
  outbound: FlightWithDetails[];
  return?: FlightWithDetails[];
}

export interface FavoriteItem {
  flightId: number;
  addedAt: string;
}
