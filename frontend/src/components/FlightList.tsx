import { useState, useMemo } from 'react';
import { SearchResult, Flight, FilterState } from '../types';
import FlightCard from './FlightCard';
import FilterSidebar from './FilterSidebar';
import LoadingSkeleton from './LoadingSkeleton';

interface FlightListProps {
  searchResult: SearchResult | null;
  isLoading: boolean;
  favorites: number[];
  onToggleFavorite: (flight: Flight) => void;
  passengers: number;
}

function getTimeSlot(time: string): string {
  const hour = parseInt(time.split(':')[0]);
  if (hour >= 6 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 18) return 'afternoon';
  if (hour >= 18) return 'evening';
  return 'night';
}

export default function FlightList({ searchResult, isLoading, favorites, onToggleFavorite, passengers }: FlightListProps) {
  const allFlights = useMemo(() => {
    if (!searchResult) return [];
    return searchResult.outbound;
  }, [searchResult]);

  const maxPrice = useMemo(() => {
    if (allFlights.length === 0) return 5000;
    return Math.max(...allFlights.map(f => f.price));
  }, [allFlights]);

  const availableAirlines = useMemo(() => {
    const names = new Set(allFlights.map(f => f.airline_name));
    return Array.from(names);
  }, [allFlights]);

  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 10000],
    airlines: [],
    departureTimeSlots: [],
  });

  const [activeTab, setActiveTab] = useState<'outbound' | 'return'>('outbound');

  const filteredFlights = useMemo(() => {
    const source = activeTab === 'outbound' 
      ? (searchResult?.outbound || [])
      : (searchResult?.return || []);
    
    return source.filter(flight => {
      if (flight.price < filters.priceRange[0] || flight.price > filters.priceRange[1]) return false;
      if (filters.airlines.length > 0 && !filters.airlines.includes(flight.airline_name)) return false;
      if (filters.departureTimeSlots.length > 0 && !filters.departureTimeSlots.includes(getTimeSlot(flight.departure_time))) return false;
      return true;
    });
  }, [searchResult, filters, activeTab]);

  if (isLoading) {
    return (
      <div className="mt-6">
        <div className="space-y-4">
          {[1, 2, 3].map(i => <LoadingSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  if (!searchResult) return null;

  const hasReturn = searchResult.return && searchResult.return.length > 0;

  return (
    <div className="mt-6 flex gap-6">
      <div className="w-64 flex-shrink-0">
        <FilterSidebar
          filters={filters}
          onFiltersChange={setFilters}
          availableAirlines={availableAirlines}
          maxPrice={maxPrice}
        />
      </div>
      
      <div className="flex-1">
        {hasReturn && (
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setActiveTab('outbound')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                activeTab === 'outbound'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 border border-gray-300 hover:border-blue-400'
              }`}
            >
              ➜ Gidiş Uçuşları ({searchResult.outbound.length})
            </button>
            <button
              onClick={() => setActiveTab('return')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                activeTab === 'return'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 border border-gray-300 hover:border-blue-400'
              }`}
            >
              ← Dönüş Uçuşları ({(searchResult.return || []).length})
            </button>
          </div>
        )}

        <div className="mb-3 flex items-center justify-between">
          <p className="text-gray-600 text-sm">
            <span className="font-semibold text-gray-800">{filteredFlights.length}</span> uçuş bulundu
          </p>
        </div>

        {filteredFlights.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
            <p className="text-4xl mb-4">✈️</p>
            <p className="text-gray-600 font-medium">Bu kriterlere uygun uçuş bulunamadı.</p>
            <p className="text-gray-400 text-sm mt-2">Filtreleri değiştirmeyi deneyin.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredFlights.map(flight => (
              <FlightCard
                key={flight.id}
                flight={flight}
                isFavorite={favorites.includes(flight.id)}
                onToggleFavorite={onToggleFavorite}
                passengers={passengers}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
