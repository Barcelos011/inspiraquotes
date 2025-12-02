import React, { useState, useEffect } from 'react';
import { Menu, Home, Compass, Heart } from 'lucide-react';
import { Quote, ScreenName } from './types';
import { fetchTodayQuote, fetchRandomQuotes } from './services/zenQuotes';

// Components
import Drawer from './components/Drawer';
import QuoteModal from './components/QuoteModal';

// Screens
import HomeScreen from './screens/HomeScreen';
import ExploreScreen from './screens/ExploreScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import AboutScreen from './screens/AboutScreen';

const App: React.FC = () => {
  // Navigation State
  const [currentScreen, setCurrentScreen] = useState<ScreenName>('Home');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Data State
  const [todayQuote, setTodayQuote] = useState<Quote | null>(null);
  const [quotesList, setQuotesList] = useState<Quote[]>([]);
  const [favorites, setFavorites] = useState<Quote[]>([]);
  
  // UI State
  const [loading, setLoading] = useState(true);
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null); // For Modal

  // Load Initial Data
  useEffect(() => {
    loadData();
    // Load favorites from local storage
    const savedFavs = localStorage.getItem('favorites');
    if (savedFavs) {
      setFavorites(JSON.parse(savedFavs));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const loadData = async () => {
    setLoading(true);
    try {
      const today = await fetchTodayQuote();
      setTodayQuote(today[0]);
      
      const random = await fetchRandomQuotes();
      setQuotesList(random);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (quote: Quote) => {
    const exists = favorites.some(f => f.q === quote.q);
    if (exists) {
      setFavorites(prev => prev.filter(f => f.q !== quote.q));
    } else {
      setFavorites(prev => [...prev, quote]);
    }
  };

  const isFavorite = (quote: Quote | null) => {
    if (!quote) return false;
    return favorites.some(f => f.q === quote.q);
  };

  // Render Logic based on Screen
  const renderScreen = () => {
    switch (currentScreen) {
      case 'Home':
        return <HomeScreen quote={todayQuote} loading={loading} onRefresh={loadData} />;
      case 'Explore':
        return <ExploreScreen quotes={quotesList} loading={loading} onSelectQuote={setSelectedQuote} />;
      case 'Favorites':
        return <FavoritesScreen favorites={favorites} onRemoveFavorite={toggleFavorite} onSelectQuote={setSelectedQuote} />;
      case 'About':
        return <AboutScreen />;
      default:
        return <div className="p-8 text-center text-slate-500">Tela em construção: {currentScreen}</div>;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center font-sans">
      
      {/* Mobile Simulator Container */}
      <div className="w-full max-w-md h-[100dvh] bg-slate-900 relative overflow-hidden shadow-2xl sm:rounded-[3rem] sm:h-[90vh] sm:border-[8px] sm:border-black flex flex-col ring-1 ring-slate-800">
        
        {/* Status Bar Simulation (Desktop only visual) */}
        <div className="hidden sm:block absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-6 bg-black rounded-b-3xl z-50"></div>

        {/* Header */}
        <header className="h-16 bg-slate-900 flex items-center justify-between px-4 border-b border-slate-800 z-20 shrink-0">
          <button 
            onClick={() => setIsDrawerOpen(true)}
            className="p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-100"
          >
            <Menu />
          </button>
          <span className="font-bold text-lg text-slate-100 tracking-wide">
            {currentScreen === 'Home' ? 'InspiraQuotes' : currentScreen === 'Explore' ? 'Explorar' : currentScreen === 'Favorites' ? 'Favoritos' : 'Sobre'}
          </span>
          <div className="w-10"></div> {/* Spacer for alignment */}
        </header>

        {/* Main Content Area */}
        <main className="flex-1 relative overflow-hidden flex flex-col bg-slate-900 text-slate-100">
          {renderScreen()}
        </main>

        {/* Bottom Tab Bar */}
        <div className="bg-slate-900 border-t border-slate-800 h-20 flex justify-around items-center px-2 pb-4 shrink-0 z-30">
          <button 
            onClick={() => setCurrentScreen('Home')}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${currentScreen === 'Home' ? 'text-purple-400' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <Home size={24} strokeWidth={currentScreen === 'Home' ? 2.5 : 2} />
            <span className="text-[10px] font-medium">Início</span>
          </button>

          <button 
            onClick={() => setCurrentScreen('Explore')}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${currentScreen === 'Explore' ? 'text-purple-400' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <Compass size={24} strokeWidth={currentScreen === 'Explore' ? 2.5 : 2} />
            <span className="text-[10px] font-medium">Explorar</span>
          </button>

          <button 
            onClick={() => setCurrentScreen('Favorites')}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${currentScreen === 'Favorites' ? 'text-purple-400' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <Heart size={24} strokeWidth={currentScreen === 'Favorites' ? 2.5 : 2} />
            <span className="text-[10px] font-medium">Favoritos</span>
          </button>
        </div>

        {/* Global Components: Drawer & Modal */}
        <Drawer 
          isOpen={isDrawerOpen} 
          onClose={() => setIsDrawerOpen(false)} 
          onNavigate={setCurrentScreen}
          activeScreen={currentScreen}
        />

        <QuoteModal 
          quote={selectedQuote}
          isOpen={!!selectedQuote}
          onClose={() => setSelectedQuote(null)}
          onToggleFavorite={toggleFavorite}
          isFavorite={isFavorite(selectedQuote)}
        />

      </div>
    </div>
  );
};

export default App;