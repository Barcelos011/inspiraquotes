import React from 'react';
import { ShieldCheck, Mail, Github } from 'lucide-react';

const AboutScreen: React.FC = () => {
  return (
    <div className="flex-1 bg-slate-900 p-6 overflow-y-auto pb-24">
      <h2 className="text-2xl font-bold text-slate-100 mb-6">Sobre o App</h2>
      
      <div className="bg-slate-800 rounded-xl shadow-sm p-6 mb-6 border border-slate-700">
        <h3 className="font-semibold text-lg text-slate-100 mb-2">InspiraQuotes</h3>
        <p className="text-slate-400 text-sm leading-relaxed">
          Desenvolvido como um projeto prático de React Native (simulado via React Web) para demonstrar habilidades em consumo de API, navegação e estilização. Versão com tema escuro e frases em Português.
        </p>
      </div>

      <div className="space-y-4">
        <div className="bg-slate-800 p-4 rounded-xl flex items-center space-x-4 shadow-sm border border-slate-700">
          <div className="bg-blue-900/30 p-2 rounded-lg">
            <ShieldCheck className="text-blue-400" size={24} />
          </div>
          <div>
            <h4 className="font-medium text-slate-200">API Utilizada</h4>
            <p className="text-xs text-slate-500">ZenQuotes.io (Simulado/PT)</p>
          </div>
        </div>

        <div className="bg-slate-800 p-4 rounded-xl flex items-center space-x-4 shadow-sm border border-slate-700">
          <div className="bg-green-900/30 p-2 rounded-lg">
            <Github className="text-green-400" size={24} />
          </div>
          <div>
            <h4 className="font-medium text-slate-200">Código Aberto</h4>
            <p className="text-xs text-slate-500">Licença MIT</p>
          </div>
        </div>

        <div className="bg-slate-800 p-4 rounded-xl flex items-center space-x-4 shadow-sm border border-slate-700">
          <div className="bg-purple-900/30 p-2 rounded-lg">
            <Mail className="text-purple-400" size={24} />
          </div>
          <div>
            <h4 className="font-medium text-slate-200">Contato</h4>
            <p className="text-xs text-slate-500">dev@example.com</p>
          </div>
        </div>
      </div>
      
      <div className="mt-8 text-center">
        <p className="text-xs text-slate-600">© 2024 InspiraQuotes Inc.</p>
      </div>
    </div>
  );
};

export default AboutScreen;