import React from 'react';
import { X, Check, ArrowRight } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useContent } from '../context/ContentContext';

export const ProblemSolution: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { content } = useContent();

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
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl mb-6 tracking-tight">
            Tecnologia não precisa ser <br className="hidden md:block" />
            <span className="text-slate-400 line-through decoration-red-500 decoration-4">cara e demorada</span>.
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            O modelo tradicional de desenvolvimento falha com pequenas empresas. Nós criamos uma nova via.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* The Old Way */}
          <div className="group relative">
            <div className="absolute inset-0 bg-red-100 rounded-3xl transform rotate-2 transition-transform group-hover:rotate-3"></div>
            <div className="relative bg-white p-8 lg:p-10 rounded-3xl border border-red-100 shadow-sm h-full">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-red-100 text-red-600 mb-6">
                <X size={24} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">{content.comparison.title_traditional}</h3>
              <ul className="space-y-5">
                {content.comparison?.items_traditional?.map((item, idx) => (
                  <li key={idx} className="flex items-start text-slate-600">
                    <X className="w-5 h-5 text-red-400 mr-3 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* The New Way */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-green-400 to-emerald-500 rounded-3xl transform -rotate-1 transition-transform group-hover:-rotate-2 blur opacity-30"></div>
            <div className="relative bg-slate-900 p-8 lg:p-10 rounded-3xl border border-slate-800 shadow-2xl h-full">
              <div className="absolute top-0 right-0 bg-green-500 text-white text-xs font-bold px-4 py-1.5 rounded-bl-2xl rounded-tr-2xl">
                RECOMENDADO
              </div>
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-green-500/20 text-green-400 mb-6">
                <Check size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">{content.comparison.title_new}</h3>
              <ul className="space-y-5">
                {content.comparison?.items_new?.map((item, idx) => (
                  <li key={idx} className="flex items-start text-slate-300">
                    <div className="bg-green-500/20 rounded-full p-0.5 mr-3 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-green-400" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-8 border-t border-slate-800">
                <button
                  onClick={handleScrollToContact}
                  className="inline-flex items-center text-green-400 font-semibold hover:text-green-300 transition-colors focus:outline-none group"
                >
                  Começar agora <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};