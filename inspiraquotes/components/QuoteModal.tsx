import React from 'react';
import { Quote } from '../types';
import { X, Share2, Heart, Copy } from 'lucide-react';

interface QuoteModalProps {
  quote: Quote | null;
  isOpen: boolean;
  onClose: () => void;
  onToggleFavorite: (quote: Quote) => void;
  isFavorite: boolean;
}

const QuoteModal: React.FC<QuoteModalProps> = ({ quote, isOpen, onClose, onToggleFavorite, isFavorite }) => {
  if (!isOpen || !quote) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(`"${quote.q}" - ${quote.a}`);
    alert("Citação copiada para a área de transferência!");
  };

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden transform transition-all scale-100 border border-slate-700">
        
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-slate-800">
          <h3 className="font-semibold text-slate-100">Detalhes</h3>
          <button onClick={onClose} className="p-1 hover:bg-slate-800 rounded-full transition-colors">
            <X size={24} className="text-slate-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 flex flex-col items-center text-center">
          <div className="mb-6">
            <span className="text-6xl text-purple-500/20 font-serif leading-none">"</span>
            <p className="text-xl font-medium text-slate-100 -mt-6 px-2">
              {quote.q}
            </p>
          </div>
          <p className="text-sm font-semibold text-purple-400 uppercase tracking-wider">
            — {quote.a}
          </p>
        </div>

        {/* Actions */}
        <div className="bg-slate-950 p-4 grid grid-cols-3 gap-2 border-t border-slate-800">
          <button 
            onClick={handleCopy}
            className="flex flex-col items-center justify-center p-2 rounded-lg hover:bg-slate-800 transition-colors group"
          >
            <Copy size={20} className="text-slate-400 mb-1 group-hover:text-slate-200" />
            <span className="text-xs text-slate-500 group-hover:text-slate-300">Copiar</span>
          </button>

          <button 
            onClick={() => onToggleFavorite(quote)}
            className="flex flex-col items-center justify-center p-2 rounded-lg hover:bg-slate-800 transition-colors group"
          >
            <Heart 
              size={20} 
              className={`mb-1 transition-colors ${isFavorite ? 'fill-red-500 text-red-500' : 'text-slate-400 group-hover:text-slate-200'}`} 
            />
            <span className={`text-xs ${isFavorite ? 'text-red-500' : 'text-slate-500 group-hover:text-slate-300'}`}>
              {isFavorite ? 'Salvo' : 'Salvar'}
            </span>
          </button>

          <button 
            className="flex flex-col items-center justify-center p-2 rounded-lg hover:bg-slate-800 transition-colors group"
            onClick={() => alert("Simulação: Compartilhar no Instagram/WhatsApp")}
          >
            <Share2 size={20} className="text-slate-400 mb-1 group-hover:text-slate-200" />
            <span className="text-xs text-slate-500 group-hover:text-slate-300">Enviar</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuoteModal;