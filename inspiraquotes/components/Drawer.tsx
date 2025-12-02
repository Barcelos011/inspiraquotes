import React from 'react';
import { ScreenName } from '../types';
import { Home, Compass, Heart, Info, Settings, User } from 'lucide-react';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (screen: ScreenName) => void;
  activeScreen: ScreenName;
}

const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, onNavigate, activeScreen }) => {
  const menuItems = [
    { name: 'Home', icon: Home, label: 'Início' },
    { name: 'Explore', icon: Compass, label: 'Explorar' },
    { name: 'Favorites', icon: Heart, label: 'Favoritos' },
    { name: 'About', icon: Info, label: 'Sobre' },
    { name: 'Settings', icon: Settings, label: 'Configurações' },
  ];

  return (
    <>
      {/* Overlay */}
      <div 
        className={`absolute inset-0 bg-black/80 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Sidebar Content */}
      <div className={`absolute top-0 left-0 bottom-0 w-64 bg-slate-900 z-50 shadow-2xl border-r border-slate-800 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        
        {/* Drawer Header */}
        <div className="h-40 bg-gradient-to-br from-purple-800 to-indigo-900 flex flex-col justify-end p-6">
          <div className="bg-white/10 w-12 h-12 rounded-full flex items-center justify-center mb-3 backdrop-blur-sm ring-1 ring-white/20">
            <User className="text-white" />
          </div>
          <h2 className="text-white text-xl font-bold">InspiraQuotes</h2>
          <p className="text-purple-200 text-xs">Sua dose diária de motivação</p>
        </div>

        {/* Menu Items */}
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => {
                onNavigate(item.name as ScreenName);
                onClose();
              }}
              className={`w-full flex items-center space-x-4 px-4 py-3 rounded-xl transition-colors ${
                activeScreen === item.name 
                  ? 'bg-purple-500/10 text-purple-400' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
              }`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 w-full p-4 border-t border-slate-800">
          <p className="text-xs text-slate-500 text-center">Versão 1.0.0 (Expo Web)</p>
        </div>
      </div>
    </>
  );
};

export default Drawer;