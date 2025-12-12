import React from 'react';
import { Lightbulb, PenTool, Code2, Rocket } from 'lucide-react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from './Button';
import { useContent } from '../context/ContentContext';

export const Process: React.FC = () => {
  const { content } = useContent();
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-100 -translate-x-1/2 hidden md:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-base text-primary-600 font-bold tracking-wide uppercase mb-2">Como Funciona</h2>
          <p className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Do Zero ao Lançamento em 4 Passos
          </p>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            Simplificamos o processo de desenvolvimento para que você foque no seu negócio, não na tecnologia.
          </p>
        </div>

        <div className="space-y-12 relative mb-16">
          {content.process?.map((step, index) => {
            const IconComponent = (Icons as any)[step.icon_name] || Icons.Lightbulb;
            // Definir cores baseado no índice para manter o visual colorido
            const colors = [
              'bg-yellow-100 text-yellow-600',
              'bg-purple-100 text-purple-600',
              'bg-blue-100 text-blue-600',
              'bg-green-100 text-green-600'
            ];
            const colorClass = colors[index % colors.length];

            return (
              <div key={index} className="relative">
                <div className={`md:flex items-center justify-between ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>

                  {/* Empty Space for layout balance */}
                  <div className="hidden md:block w-5/12" />

                  {/* Center Icon */}
                  <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center justify-center">
                    <div className={`w-12 h-12 rounded-full border-4 border-white shadow-lg flex items-center justify-center z-10 ${colorClass}`}>
                      <IconComponent size={20} />
                    </div>
                    {index !== content.process.length - 1 && (
                      <div className="h-full w-0.5 bg-slate-200 absolute top-12 md:hidden" />
                    )}
                  </div>

                  {/* Content Card */}
                  <div className="w-full md:w-5/12 pl-16 md:pl-0">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className={`bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow ${index % 2 === 0 ? 'text-left md:text-left' : 'text-left md:text-right'}`}
                    >
                      <span className="text-5xl font-black text-slate-200 absolute -top-4 -right-2 md:static md:block md:mb-2 leading-none opacity-50 md:opacity-100">
                        0{step.step_number}
                      </span>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                      <p className="text-slate-600 leading-relaxed text-sm">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center relative z-20">
          <div className="inline-flex flex-col items-center">
            <div className="h-12 w-0.5 bg-slate-200 mb-6 hidden md:block"></div>
            <p className="text-slate-500 mb-4 font-medium">O processo é simples. O resultado é incrível.</p>
            <a href="#contato">
              <Button variant="primary" className="rounded-full px-8 py-3 shadow-lg shadow-primary-500/25">
                INICIAR MEU PROJETO
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};