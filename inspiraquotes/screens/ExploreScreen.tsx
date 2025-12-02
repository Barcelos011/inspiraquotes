import React from 'react';
import { Quote } from '../types';
import { Search } from 'lucide-react';

interface ExploreScreenProps {
  quotes: Quote[];
  onSelectQuote: (quote: Quote) => void;
  loading: boolean;
}

const ExploreScreen: React.FC<ExploreScreenProps> = ({ quotes, onSelectQuote, loading }) => {
  return (
    <div className="flex-1 flex flex-col h-full bg-slate-900">
      <div className="p-4 bg-slate-900 shadow-sm z-10 sticky top-0 border-b border-slate-800">
        <h2 className="text-2xl font-bold text-slate-100 mb-4">Explorar</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar por autor ou palavra..." 
            className="w-full bg-slate-800 text-slate-100 pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 border border-slate-700 placeholder-slate-500 transition-all"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-24 no-scrollbar">
        {loading ? (
           Array.from({ length: 5 }).map((_, i) => (
             <div key={i} className="bg-slate-800 p-6 rounded-xl shadow-sm animate-pulse border border-slate-700">
                <div className="h-4 bg-slate-700 rounded w-full mb-3"></div>
                <div className="h-4 bg-slate-700 rounded w-2/3 mb-4"></div>
                <div className="h-3 bg-slate-700 rounded w-1/4"></div>
             </div>
           ))
        ) : (
          quotes.map((quote, index) => (
            <div 
              key={index}
              onClick={() => onSelectQuote(quote)}
              className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700/50 hover:border-slate-600 transition-all cursor-pointer active:bg-slate-700"
            >
              <p className="text-slate-200 font-medium mb-3 line-clamp-3 leading-relaxed">"{quote.q}"</p>
              <p className="text-sm text-purple-400 font-semibold uppercase tracking-wide opacity-90">{quote.a}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ExploreScreen;