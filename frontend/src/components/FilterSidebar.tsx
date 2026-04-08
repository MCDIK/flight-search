import { FilterState } from '../types';

interface FilterSidebarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  availableAirlines: string[];
  maxPrice: number;
}

const TIME_SLOTS = [
  { id: 'morning', label: 'Sabah (06:00-12:00)', icon: '🌅' },
  { id: 'afternoon', label: 'Öğleden Sonra (12:00-18:00)', icon: '☀️' },
  { id: 'evening', label: 'Akşam (18:00-24:00)', icon: '🌆' },
  { id: 'night', label: 'Gece (00:00-06:00)', icon: '🌙' },
];

export default function FilterSidebar({ filters, onFiltersChange, availableAirlines, maxPrice }: FilterSidebarProps) {
  const handlePriceChange = (index: 0 | 1, value: number) => {
    const newRange: [number, number] = [...filters.priceRange] as [number, number];
    newRange[index] = value;
    onFiltersChange({ ...filters, priceRange: newRange });
  };

  const handleAirlineToggle = (airline: string) => {
    const newAirlines = filters.airlines.includes(airline)
      ? filters.airlines.filter(a => a !== airline)
      : [...filters.airlines, airline];
    onFiltersChange({ ...filters, airlines: newAirlines });
  };

  const handleTimeSlotToggle = (slotId: string) => {
    const newSlots = filters.departureTimeSlots.includes(slotId)
      ? filters.departureTimeSlots.filter(s => s !== slotId)
      : [...filters.departureTimeSlots, slotId];
    onFiltersChange({ ...filters, departureTimeSlots: newSlots });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
      <h3 className="font-bold text-gray-800 text-lg mb-5">Filtrele</h3>

      {/* Price Range */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-700 mb-3 text-sm">Fiyat Aralığı (₺)</h4>
        <div className="flex gap-2 items-center">
          <input
            type="number"
            min={0}
            max={filters.priceRange[1]}
            value={filters.priceRange[0]}
            onChange={e => handlePriceChange(0, Number(e.target.value))}
            className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Min"
          />
          <span className="text-gray-400">-</span>
          <input
            type="number"
            min={filters.priceRange[0]}
            max={maxPrice}
            value={filters.priceRange[1]}
            onChange={e => handlePriceChange(1, Number(e.target.value))}
            className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Max"
          />
        </div>
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>0 ₺</span>
          <span>{maxPrice.toLocaleString('tr-TR')} ₺</span>
        </div>
      </div>

      {/* Airlines */}
      {availableAirlines.length > 0 && (
        <div className="mb-6">
          <h4 className="font-semibold text-gray-700 mb-3 text-sm">Havayolu</h4>
          <div className="space-y-2">
            {availableAirlines.map(airline => (
              <label key={airline} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.airlines.includes(airline)}
                  onChange={() => handleAirlineToggle(airline)}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="text-sm text-gray-700">{airline}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Departure Time Slots */}
      <div>
        <h4 className="font-semibold text-gray-700 mb-3 text-sm">Kalkış Saati</h4>
        <div className="space-y-2">
          {TIME_SLOTS.map(slot => (
            <label key={slot.id} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.departureTimeSlots.includes(slot.id)}
                onChange={() => handleTimeSlotToggle(slot.id)}
                className="w-4 h-4 text-blue-600 rounded"
              />
              <span className="text-sm text-gray-700">{slot.icon} {slot.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
