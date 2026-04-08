import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import SearchForm from '../components/SearchForm';
import { City } from '../types';

const mockCities: City[] = [
  { id: 1, name: 'İstanbul Atatürk', code: 'IST', country: 'Türkiye' },
  { id: 2, name: 'Ankara Esenboğa', code: 'ESB', country: 'Türkiye' },
];

describe('SearchForm', () => {
  it('renders search form with required fields', () => {
    const onSearch = vi.fn();
    render(<SearchForm cities={mockCities} onSearch={onSearch} isLoading={false} />);
    
    expect(screen.getByText(/Tek Yön/)).toBeInTheDocument();
    expect(screen.getByText(/Gidiş-Dönüş/)).toBeInTheDocument();
    expect(screen.getByText('Kalkış')).toBeInTheDocument();
    expect(screen.getByText('Varış')).toBeInTheDocument();
  });

  it('shows return date when round-trip is selected', () => {
    const onSearch = vi.fn();
    render(<SearchForm cities={mockCities} onSearch={onSearch} isLoading={false} />);
    
    const roundTripBtn = screen.getByText(/Gidiş-Dönüş/);
    fireEvent.click(roundTripBtn);
    
    expect(screen.getByText('Dönüş Tarihi')).toBeInTheDocument();
  });

  it('shows validation errors when submitting empty form', () => {
    const onSearch = vi.fn();
    render(<SearchForm cities={mockCities} onSearch={onSearch} isLoading={false} />);
    
    const submitBtn = screen.getByText(/✈ Uçuş Ara/);
    fireEvent.click(submitBtn);
    
    expect(screen.getByText('Kalkış şehri seçiniz')).toBeInTheDocument();
    expect(screen.getByText('Varış şehri seçiniz')).toBeInTheDocument();
    expect(onSearch).not.toHaveBeenCalled();
  });

  it('calls onSearch when form is valid', () => {
    const onSearch = vi.fn();
    render(<SearchForm cities={mockCities} onSearch={onSearch} isLoading={false} />);
    
    const selects = screen.getAllByRole('combobox');
    fireEvent.change(selects[0], { target: { value: 'IST' } });
    fireEvent.change(selects[1], { target: { value: 'ESB' } });
    
    const submitBtn = screen.getByText(/✈ Uçuş Ara/);
    fireEvent.click(submitBtn);
    
    expect(onSearch).toHaveBeenCalledOnce();
  });
});
