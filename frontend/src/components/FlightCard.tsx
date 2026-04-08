import { useState } from 'react';
import { Flight } from '../types';
import FlightDetailModal from './FlightDetailModal';

interface FlightCardProps {
  flight: Flight;
  isFavorite: boolean;
  onToggleFavorite: (flight: Flight) => void;
  passengers: number;
}

function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}s ${m}dk`;
}

export default function FlightCard({ flight, isFavorite, onToggleFavorite, passengers }: FlightCardProps) {
  const [showModal, setShowModal] = useState(false);
  const totalPrice = flight.price * passengers;

  const airlineColors: Record<string, string> = {
    TK: 'bg-red-100 text-red-700',
    PC: 'bg-orange-100 text-orange-700',
    AJ: 'bg-purple-100 text-purple-700',
    XQ: 'bg-yellow-100 text-yellow-700',
  };
  const badgeColor = airlineColors[flight.airline_code] || 'bg-blue-100 text-blue-700';

  return (
    <>
      <div 
        className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer p-5"
        onClick={() => setShowModal(true)}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg ${badgeColor}`}>
              {flight.airline_code}
            </div>
            <div>
              <p className="font-semibold text-gray-800">{flight.airline_name}</p>
              <p className="text-sm text-gray-500">{flight.flight_number}</p>
            </div>
          </div>
          <button
            onClick={e => { e.stopPropagation(); onToggleFavorite(flight); }}
            className={`p-2 rounded-full transition-colors ${
              isFavorite ? 'text-red-500 bg-red-50 hover:bg-red-100' : 'text-gray-400 hover:text-red-400 hover:bg-red-50'
            }`}
            title={isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'}
          >
            <svg className="w-5 h-5" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">{flight.departure_time}</p>
            <p className="text-sm text-gray-500">{flight.origin_code}</p>
            <p className="text-xs text-gray-400 truncate max-w-[100px]">{flight.origin_name}</p>
          </div>

          <div className="flex-1 mx-4 text-center">
            <p className="text-xs text-gray-400 mb-1">{formatDuration(flight.duration_minutes)}</p>
            <div className="flex items-center gap-1">
              <div className="flex-1 h-px bg-gray-300"></div>
              <span className="text-gray-400">✈</span>
              <div className="flex-1 h-px bg-gray-300"></div>
            </div>
            <p className="text-xs text-gray-400 mt-1">Direkt</p>
          </div>

          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">{flight.arrival_time}</p>
            <p className="text-sm text-gray-500">{flight.destination_code}</p>
            <p className="text-xs text-gray-400 truncate max-w-[100px]">{flight.destination_name}</p>
          </div>

          <div className="text-right ml-4">
            <p className="text-2xl font-bold text-blue-600">
              {totalPrice.toLocaleString('tr-TR')} ₺
            </p>
            {passengers > 1 && (
              <p className="text-xs text-gray-400">{flight.price.toLocaleString('tr-TR')} ₺/kişi</p>
            )}
            <span className={`text-xs px-2 py-0.5 rounded-full mt-1 inline-block ${
              flight.available_seats < 10 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
            }`}>
              {flight.available_seats} koltuk
            </span>
          </div>
        </div>
      </div>

      {showModal && (
        <FlightDetailModal 
          flight={flight} 
          passengers={passengers}
          isFavorite={isFavorite}
          onToggleFavorite={onToggleFavorite}
          onClose={() => setShowModal(false)} 
        />
      )}
    </>
  );
}
