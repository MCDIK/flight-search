import { useState, useEffect } from 'react';
import Header from './components/Header';
import SearchForm from './components/SearchForm';
import FlightList from './components/FlightList';
import FavoritesList from './components/FavoritesList';
import { citiesApi } from './services/api';
import { City, Flight, SearchResult, SearchParams } from './types';

type ActiveView = 'search' | 'favorites';

function App() {
  const [activeView, setActiveView] = useState<ActiveView>('search');
  const [cities, setCities] = useState<City[]>([]);
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<number[]>(() => {
    const stored = localStorage.getItem('favorites');
    return stored ? JSON.parse(stored) : [];
  });
  const [lastSearchParams, setLastSearchParams] = useState<SearchParams | null>(null);

  useEffect(() => {
    citiesApi.getAll().then(setCities).catch(console.error);
  }, []);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const handleSearch = async (params: SearchParams) => {
    setIsSearching(true);
    setSearchError(null);
    setLastSearchParams(params);
    try {
      const { flightsApi } = await import('./services/api');
      const result = await flightsApi.search(params);
      setSearchResult(result);
    } catch (err) {
      setSearchError('Uçuşlar aranırken bir hata oluştu. Lütfen tekrar deneyin.');
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  const handleToggleFavorite = (flight: Flight) => {
    setFavorites(prev => {
      if (prev.includes(flight.id)) {
        return prev.filter(id => id !== flight.id);
      }
      return [...prev, flight.id];
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeView={activeView} onViewChange={setActiveView} favoritesCount={favorites.length} />
      <main className="container mx-auto px-4 py-6 max-w-6xl">
        {activeView === 'search' ? (
          <>
            <SearchForm cities={cities} onSearch={handleSearch} isLoading={isSearching} />
            {searchError && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                {searchError}
              </div>
            )}
            {(isSearching || searchResult) && (
              <FlightList
                searchResult={searchResult}
                isLoading={isSearching}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                passengers={lastSearchParams?.passengers || 1}
              />
            )}
          </>
        ) : (
          <FavoritesList
            favoriteIds={favorites}
            onToggleFavorite={handleToggleFavorite}
          />
        )}
      </main>
    </div>
  );
}

export default App;
