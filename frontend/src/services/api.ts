import axios from 'axios';
import { City, Airline, Flight, SearchParams, SearchResult } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const citiesApi = {
  getAll: async (): Promise<City[]> => {
    const response = await api.get('/api/cities');
    return response.data;
  },
};

export const airlinesApi = {
  getAll: async (): Promise<Airline[]> => {
    const response = await api.get('/api/airlines');
    return response.data;
  },
};

export const flightsApi = {
  search: async (params: SearchParams): Promise<SearchResult> => {
    const response = await api.get('/api/flights/search', { params });
    return response.data;
  },
  getById: async (id: number): Promise<Flight> => {
    const response = await api.get(`/api/flights/${id}`);
    return response.data;
  },
};

export const favoritesApi = {
  getAll: async (): Promise<Flight[]> => {
    const response = await api.get('/api/favorites');
    return response.data;
  },
  add: async (flightId: number): Promise<void> => {
    await api.post('/api/favorites', { flightId });
  },
  remove: async (flightId: number): Promise<void> => {
    await api.delete(`/api/favorites/${flightId}`);
  },
};
