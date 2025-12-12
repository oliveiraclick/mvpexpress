import React from 'react';
import { Quote } from 'lucide-react';
import { Testimonial } from '../types';
import { useContent } from '../context/ContentContext';



export const Testimonials: React.FC = () => {
  const { content } = useContent();
  return (
    <section id="depoimentos" className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">O que nossos clientes dizem</h2>
          <p className="text-lg text-slate-600">Empresas reais, resultados reais.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {content.testimonials.map((t) => (
            <div key={t.id} className="bg-slate-50 p-8 rounded-2xl relative border border-slate-100">
              <Quote className="absolute top-6 left-6 text-indigo-200 h-8 w-8" />
              <p className="text-slate-700 italic mb-8 relative z-10 pt-6">"{t.content}"</p>

              <div className="flex items-center">
                <img
                  src={t.avatar_url}
                  alt={t.name}
                  className="h-12 w-12 rounded-full object-cover border-2 border-white shadow-sm mr-4"
                />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{t.name}</h4>
                  <p className="text-slate-500 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Simple Logo Strip Removed as requested */}
      </div>
    </section>
  );
};