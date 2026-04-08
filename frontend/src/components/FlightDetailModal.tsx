import { Flight } from '../types';

interface FlightDetailModalProps {
  flight: Flight;
  passengers: number;
  isFavorite: boolean;
  onToggleFavorite: (flight: Flight) => void;
  onClose: () => void;
}

function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h} saat ${m} dakika`;
}

export default function FlightDetailModal({ flight, passengers, isFavorite, onToggleFavorite, onClose }: FlightDetailModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white px-6 py-4 rounded-t-2xl flex justify-between items-center">
          <div>
            <h3 className="text-lg font-bold">{flight.flight_number}</h3>
            <p className="text-blue-200 text-sm">{flight.airline_name}</p>
          </div>
          <button onClick={onClose} className="text-white hover:text-blue-200 text-2xl font-light">✕</button>
        </div>
        
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="text-center">
              <p className="text-4xl font-bold text-gray-900">{flight.departure_time}</p>
              <p className="text-xl font-semibold text-blue-600 mt-1">{flight.origin_code}</p>
              <p className="text-sm text-gray-500 mt-1">{flight.origin_name}</p>
            </div>
            <div className="flex-1 mx-6 text-center">
              <p className="text-sm text-gray-500 mb-2">{formatDuration(flight.duration_minutes)}</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-0.5 bg-gray-300"></div>
                <span className="text-2xl">✈</span>
                <div className="flex-1 h-0.5 bg-gray-300"></div>
              </div>
              <p className="text-xs text-green-600 mt-2 font-medium">Direkt Uçuş</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-gray-900">{flight.arrival_time}</p>
              <p className="text-xl font-semibold text-blue-600 mt-1">{flight.destination_code}</p>
              <p className="text-sm text-gray-500 mt-1">{flight.destination_name}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-500 mb-1">Kapasite</p>
              <p className="font-semibold text-gray-800">{flight.capacity} koltuk</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-500 mb-1">Müsait Koltuk</p>
              <p className={`font-semibold ${flight.available_seats < 10 ? 'text-red-600' : 'text-green-600'}`}>
                {flight.available_seats} koltuk
              </p>
            </div>
          </div>

          <div className="bg-blue-50 rounded-xl p-4 mb-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">Bilet Fiyatı (kişi başı)</p>
                <p className="text-lg font-semibold text-gray-800">{flight.price.toLocaleString('tr-TR')} ₺</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">{passengers} yolcu için toplam</p>
                <p className="text-2xl font-bold text-blue-600">{(flight.price * passengers).toLocaleString('tr-TR')} ₺</p>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => { onToggleFavorite(flight); }}
              className={`flex-1 py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 ${
                isFavorite
                  ? 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200'
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              <svg className="w-5 h-5" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {isFavorite ? 'Favorilerden Çıkar' : 'Favorilere Ekle'}
            </button>
            <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition-colors">
              Satın Al
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
