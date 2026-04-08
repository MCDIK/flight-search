type ActiveView = 'search' | 'favorites';

interface HeaderProps {
  activeView: ActiveView;
  onViewChange: (view: ActiveView) => void;
  favoritesCount: number;
}

export default function Header({ activeView, onViewChange, favoritesCount }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-blue-700 to-blue-900 text-white shadow-lg">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">✈️</span>
            <div>
              <h1 className="text-2xl font-bold">UçuşBul</h1>
              <p className="text-blue-200 text-xs">Türkiye İç Hat Uçuşları</p>
            </div>
          </div>
          <nav className="flex gap-2">
            <button
              onClick={() => onViewChange('search')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeView === 'search'
                  ? 'bg-white text-blue-800'
                  : 'text-white hover:bg-blue-600'
              }`}
            >
              ✈ Uçuş Ara
            </button>
            <button
              onClick={() => onViewChange('favorites')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors relative ${
                activeView === 'favorites'
                  ? 'bg-white text-blue-800'
                  : 'text-white hover:bg-blue-600'
              }`}
            >
              ♥ Favorilerim
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {favoritesCount}
                </span>
              )}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
