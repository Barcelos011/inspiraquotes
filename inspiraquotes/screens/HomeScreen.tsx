import React from 'react';
import { Quote } from '../types';
import { RefreshCcw, Share2, Quote as QuoteIcon } from 'lucide-react';

interface HomeScreenProps {
  quote: Quote | null;
  loading: boolean;
  onRefresh: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ quote, loading, onRefresh }) => {
  return (
    <div className="flex-1 p-6 flex flex-col justify-center items-center h-full relative overflow-hidden bg-slate-900">
      {/* Background Decor */}
      <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-purple-600/20 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-[-50px] left-[-50px] w-64 h-64 bg-indigo-600/20 rounded-full filter blur-3xl opacity-30 animate-pulse delay-700"></div>

      <div className="z-10 w-full max-w-xs flex flex-col items-center">
        <h1 className="text-2xl font-bold text-slate-100 mb-8 tracking-tight">Citação do Dia</h1>

        {loading ? (
          <div className="animate-pulse flex flex-col items-center space-y-4 w-full">
            <div className="h-4 bg-slate-800 rounded w-3/4"></div>
            <div className="h-4 bg-slate-800 rounded w-full"></div>
            <div className="h-4 bg-slate-800 rounded w-5/6"></div>
            <div className="h-4 bg-slate-800 rounded w-1/4 mt-4"></div>
          </div>
        ) : quote ? (
          <div className="bg-slate-800/60 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-white/10 w-full transform transition-all hover:scale-[1.02]">
            <QuoteIcon className="text-purple-500 mb-4 opacity-70" size={32} />
            <p className="text-xl font-medium text-slate-100 leading-relaxed mb-6 font-serif">
              "{quote.q}"
            </p>
            <div className="w-12 h-1 bg-purple-500 rounded-full mb-4"></div>
            <p className="text-slate-400 font-semibold text-right">
              — {quote.a}
            </p>
          </div>
        ) : (
          <div className="text-red-400">Falha ao carregar citação.</div>
        )}

        <div className="flex gap-4 mt-12">
          <button 
            onClick={onRefresh}
            className="flex items-center gap-2 px-6 py-3 bg-slate-800 text-slate-200 border border-slate-700 rounded-full shadow-lg hover:bg-slate-700 transition-all active:scale-95 font-medium"
          >
            <RefreshCcw size={18} />
            Atualizar
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-full shadow-lg shadow-purple-900/50 hover:bg-purple-700 transition-all active:scale-95 font-medium">
            <Share2 size={18} />
            Compartilhar
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;