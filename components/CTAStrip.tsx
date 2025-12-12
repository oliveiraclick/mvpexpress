import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from './Button';
import { useNavigate, useLocation } from 'react-router-dom';
import { useContent } from '../context/ContentContext';

export const CTAStrip: React.FC = () => {
  const { content } = useContent();
  const navigate = useNavigate();
  const location = useLocation();

  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 -mr-10 -mt-10 opacity-10 transform rotate-12">
        <Sparkles size={200} className="text-white" />
      </div>
      <div className="absolute bottom-0 left-0 -ml-10 -mb-10 opacity-5">
        <div className="w-64 h-64 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 tracking-tight">
              {content.cta.title}
            </h2>
            <p className="text-indigo-100 text-lg font-medium">
              {content.cta.subtitle}
            </p>
          </div>
          <div className="flex-shrink-0 w-full md:w-auto">
            <Button
              onClick={handleScrollToContact}
              variant="accent"
              className="w-full md:w-auto h-14 px-8 text-lg rounded-full shadow-xl hover:scale-105 transform transition-transform text-slate-900"
            >
              {content.cta.button_text}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};