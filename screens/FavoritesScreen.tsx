import React from 'react';
import { Quote } from '../types';
import { Trash2, HeartOff } from 'lucide-react';

interface FavoritesScreenProps {
  favorites: Quote[];
  onRemoveFavorite: (quote: Quote) => void;
  onSelectQuote: (quote: Quote) => void;
}

const FavoritesScreen: React.FC<FavoritesScreenProps> = ({ favorites, onRemoveFavorite, onSelectQuote }) => {
  if (favorites.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-slate-900 h-full">
        <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6">
          <HeartOff size={32} className="text-slate-500" />
        </div>
        <h2 className="text-xl font-bold text-slate-300 mb-2">Nenhum favorito ainda</h2>
        <p className="text-slate-500">Explore novas citações e salve as que mais te inspirarem aqui!</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-900">
      <div className="p-4 bg-slate-900 shadow-sm z-10 sticky top-0 border-b border-slate-800">
        <h2 className="text-2xl font-bold text-slate-100">Meus Favoritos</h2>
        <p className="text-sm text-slate-400 mt-1">{favorites.length} citações salvas</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-24 no-scrollbar">
        {favorites.map((quote, index) => (
          <div 
            key={`${quote.a}-${index}`}
            className="bg-slate-800 rounded-xl shadow-sm border border-slate-700/50 overflow-hidden flex flex-col group"
          >
            <div 
              className="p-6 cursor-pointer"
              onClick={() => onSelectQuote(quote)}
            >
              <div className="flex items-start">
                <span className="text-4xl text-purple-500/30 font-serif mr-2 leading-none">“</span>
                <p className="text-slate-200 font-medium leading-relaxed">{quote.q}</p>
              </div>
              <p className="text-right text-sm text-purple-400 font-semibold mt-3">— {quote.a}</p>
            </div>
            
            <div className="bg-slate-950/30 px-4 py-2 flex justify-end border-t border-slate-700/50">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onRemoveFavorite(quote);
                }}
                className="flex items-center text-xs text-red-400 font-medium py-1 px-3 rounded hover:bg-red-500/10 transition-colors"
              >
                <Trash2 size={14} className="mr-1" />
                Remover
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FavoritesScreen;