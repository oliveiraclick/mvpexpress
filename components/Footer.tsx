import React from 'react';
import { Rocket, Instagram, Linkedin, Facebook, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent } from '../context/ContentContext';

export const Footer: React.FC = () => {
  const { content } = useContent();
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            {content.settings?.logo_url ? (
              <img
                src={content.settings.logo_url}
                alt={content.settings.site_name}
                className="h-8 w-auto object-contain brightness-0 invert"
              />
            ) : (
              <div className="flex items-center">
                <div className="bg-indigo-600 p-1.5 rounded-lg text-white mr-2">
                  <Rocket size={20} />
                </div>
                <span className="text-xl font-bold text-white">
                  {content.settings?.site_name?.split(' ')[0] || 'MVP'}
                  <span className="text-indigo-500">{content.settings?.site_name?.split(' ').slice(1).join(' ') || 'Express'}</span>
                </span>
              </div>
            )}
          </div>

          <div className="text-sm text-slate-400 text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} MVP Express. Todos os direitos reservados.</p>
            <div className="mt-1 flex items-center justify-center md:justify-end gap-2">
              <p>Feito para impulsionar pequenos negócios.</p>
              <Link to="/admin" className="text-slate-700 hover:text-indigo-500 transition-colors" aria-label="Acesso Admin" title="Área Administrativa">
                <Lock size={12} />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex space-x-6 mb-4 md:mb-0">
            <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
          </div>
          <div className="flex space-x-6 text-sm">
            <Link to="/termos" className="hover:text-white transition-colors">Termos de Uso</Link>
            <Link to="/privacidade" className="hover:text-white transition-colors">Política de Privacidade</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};