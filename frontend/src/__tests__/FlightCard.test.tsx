import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import FlightCard from '../components/FlightCard';
import { Flight } from '../types';

const mockFlight: Flight = {
  id: 1,
  flight_number: 'TK100',
  airline_id: 1,
  origin_id: 1,
  destination_id: 3,
  departure_time: '06:00',
  arrival_time: '07:10',
  price: 850,
  duration_minutes: 70,
  capacity: 180,
  available_seats: 45,
  days_of_week: [0, 1, 2, 3, 4, 5, 6],
  airline_name: 'Türk Hava Yolları',
  airline_code: 'TK',
  origin_name: 'İstanbul Atatürk',
  origin_code: 'IST',
  destination_name: 'Ankara Esenboğa',
  destination_code: 'ESB',
};

describe('FlightCard', () => {
  it('renders flight information correctly', () => {
    const onToggle = vi.fn();
    render(<FlightCard flight={mockFlight} isFavorite={false} onToggleFavorite={onToggle} passengers={1} />);
    
    expect(screen.getByText('TK100')).toBeInTheDocument();
    expect(screen.getByText('Türk Hava Yolları')).toBeInTheDocument();
    expect(screen.getByText('06:00')).toBeInTheDocument();
    expect(screen.getByText('07:10')).toBeInTheDocument();
    expect(screen.getByText('IST')).toBeInTheDocument();
    expect(screen.getByText('ESB')).toBeInTheDocument();
  });

  it('displays correct total price for multiple passengers', () => {
    const onToggle = vi.fn();
    render(<FlightCard flight={mockFlight} isFavorite={false} onToggleFavorite={onToggle} passengers={2} />);
    
    expect(screen.getByText('1.700 ₺')).toBeInTheDocument();
  });

  it('calls onToggleFavorite when heart button is clicked', () => {
    const onToggle = vi.fn();
    render(<FlightCard flight={mockFlight} isFavorite={false} onToggleFavorite={onToggle} passengers={1} />);
    
    const favBtn = screen.getByTitle('Favorilere ekle');
    fireEvent.click(favBtn);
    
    expect(onToggle).toHaveBeenCalledWith(mockFlight);
  });

  it('shows remove from favorites title when already favorited', () => {
    const onToggle = vi.fn();
    render(<FlightCard flight={mockFlight} isFavorite={true} onToggleFavorite={onToggle} passengers={1} />);
    
    expect(screen.getByTitle('Favorilerden çıkar')).toBeInTheDocument();
  });
});
