import { useState } from 'react';
import { City, SearchParams } from '../types';

interface SearchFormProps {
  cities: City[];
  onSearch: (params: SearchParams) => void;
  isLoading: boolean;
}

export default function SearchForm({ cities, onSearch, isLoading }: SearchFormProps) {
  const today = new Date().toISOString().split('T')[0];
  const [tripType, setTripType] = useState<'one-way' | 'round-trip'>('one-way');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState(today);
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!origin) newErrors.origin = 'Kalkış şehri seçiniz';
    if (!destination) newErrors.destination = 'Varış şehri seçiniz';
    if (origin && destination && origin === destination) newErrors.destination = 'Kalkış ve varış şehirleri farklı olmalıdır';
    if (!date) newErrors.date = 'Tarih seçiniz';
    if (tripType === 'round-trip' && !returnDate) newErrors.returnDate = 'Dönüş tarihi seçiniz';
    if (tripType === 'round-trip' && returnDate && returnDate < date) newErrors.returnDate = 'Dönüş tarihi gidiş tarihinden önce olamaz';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSearch({
      origin,
      destination,
      date,
      returnDate: tripType === 'round-trip' ? returnDate : undefined,
      passengers,
      tripType,
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-6 py-4">
        <h2 className="text-white text-xl font-semibold">Uçuş Ara</h2>
        <p className="text-blue-200 text-sm">Türkiye'nin her yerine en uygun uçuşları bulun</p>
      </div>
      <form onSubmit={handleSubmit} className="p-6">
        {/* Trip type toggle */}
        <div className="flex gap-3 mb-6">
          <button
            type="button"
            onClick={() => setTripType('one-way')}
            className={`px-5 py-2 rounded-full text-sm font-medium border transition-colors ${
              tripType === 'one-way'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400'
            }`}
          >
            ➜ Tek Yön
          </button>
          <button
            type="button"
            onClick={() => setTripType('round-trip')}
            className={`px-5 py-2 rounded-full text-sm font-medium border transition-colors ${
              tripType === 'round-trip'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400'
            }`}
          >
            ⇄ Gidiş-Dönüş
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          {/* Origin */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kalkış</label>
            <select
              value={origin}
              onChange={e => setOrigin(e.target.value)}
              className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.origin ? 'border-red-400' : 'border-gray-300'
              }`}
            >
              <option value="">Şehir seçin</option>
              {cities.map(city => (
                <option key={city.id} value={city.code}>
                  {city.name} ({city.code})
                </option>
              ))}
            </select>
            {errors.origin && <p className="text-red-500 text-xs mt-1">{errors.origin}</p>}
          </div>

          {/* Destination */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Varış</label>
            <select
              value={destination}
              onChange={e => setDestination(e.target.value)}
              className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.destination ? 'border-red-400' : 'border-gray-300'
              }`}
            >
              <option value="">Şehir seçin</option>
              {cities.map(city => (
                <option key={city.id} value={city.code}>
                  {city.name} ({city.code})
                </option>
              ))}
            </select>
            {errors.destination && <p className="text-red-500 text-xs mt-1">{errors.destination}</p>}
          </div>

          {/* Departure date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Gidiş Tarihi</label>
            <input
              type="date"
              value={date}
              min={today}
              onChange={e => setDate(e.target.value)}
              className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.date ? 'border-red-400' : 'border-gray-300'
              }`}
            />
            {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
          </div>

          {/* Return date or Passengers */}
          {tripType === 'round-trip' ? (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Dönüş Tarihi</label>
              <input
                type="date"
                value={returnDate}
                min={date || today}
                onChange={e => setReturnDate(e.target.value)}
                className={`w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.returnDate ? 'border-red-400' : 'border-gray-300'
                }`}
              />
              {errors.returnDate && <p className="text-red-500 text-xs mt-1">{errors.returnDate}</p>}
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Yolcu Sayısı</label>
              <select
                value={passengers}
                onChange={e => setPassengers(Number(e.target.value))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {[1,2,3,4,5,6,7,8,9].map(n => (
                  <option key={n} value={n}>{n} Yolcu</option>
                ))}
              </select>
            </div>
          )}
        </div>

        {tripType === 'round-trip' && (
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Yolcu Sayısı</label>
            <select
              value={passengers}
              onChange={e => setPassengers(Number(e.target.value))}
              className="w-full md:w-48 border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {[1,2,3,4,5,6,7,8,9].map(n => (
                <option key={n} value={n}>{n} Yolcu</option>
              ))}
            </select>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
              </svg>
              Aranıyor...
            </>
          ) : (
            <>✈ Uçuş Ara</>
          )}
        </button>
      </form>
    </div>
  );
}
