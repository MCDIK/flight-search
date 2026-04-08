import { useState, useEffect } from 'react';
import { Flight } from '../types';
import { favoritesApi } from '../services/api';
import FlightCard from './FlightCard';
import LoadingSkeleton from './LoadingSkeleton';

interface FavoritesListProps {
  favoriteIds: number[];
  onToggleFavorite: (flight: Flight) => void;
}

export default function FavoritesList({ favoriteIds, onToggleFavorite }: FavoritesListProps) {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (favoriteIds.length === 0) {
      setFlights([]);
      return;
    }
    setIsLoading(true);
    setError(null);
    favoritesApi.getAll()
      .then(setFlights)
      .catch(() => setError('Favoriler yüklenirken bir hata oluştu.'))
      .finally(() => setIsLoading(false));
  }, [favoriteIds]);

  if (isLoading) {
    return (
      <div className="mt-6 space-y-4">
        {[1, 2].map(i => <LoadingSkeleton key={i} />)}
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-6 bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  if (favoriteIds.length === 0 || flights.length === 0) {
    return (
      <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
        <p className="text-5xl mb-4">💔</p>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">Henüz favori uçuşunuz yok</h3>
        <p className="text-gray-500">Uçuş arayın ve beğendiğiniz uçuşları favorilerinize ekleyin.</p>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Favori Uçuşlarım ({flights.length})</h2>
      <div className="space-y-4">
        {flights.map(flight => (
          <FlightCard
            key={flight.id}
            flight={flight}
            isFavorite={favoriteIds.includes(flight.id)}
            onToggleFavorite={onToggleFavorite}
            passengers={1}
          />
        ))}
      </div>
    </div>
  );
}
