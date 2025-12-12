import React from 'react';
import { DollarSign, Zap, Target, Palette } from 'lucide-react';
import { Feature } from '../types';

import { useContent } from '../context/ContentContext';
import * as Icons from 'lucide-react';

export const Benefits: React.FC = () => {
  const { content } = useContent();
  return (
    <section id="beneficios" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-base text-primary-600 font-bold tracking-wide uppercase mb-2">Por que escolher o MVP Express?</h2>
          <p className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Tudo o que você precisa para crescer
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.benefits?.map((feature, index) => {
            const IconComponent = (Icons as any)[feature.icon_name] || Icons.HelpCircle;
            return (
              <div
                key={index}
                className="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100"
              >
                <div className="h-14 w-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                  <IconComponent size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};