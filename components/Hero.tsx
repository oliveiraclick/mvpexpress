import React from 'react';
import { ArrowRight, CheckCircle2, Zap, TrendingUp } from 'lucide-react';
import { Button } from './Button';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { useContent } from '../context/ContentContext';

export const Hero: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { content } = useContent();

  const scrollToSection = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50">
      {/* Background Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:w-1/2 text-center lg:text-left z-10"
          >
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-slate-700 text-sm font-semibold mb-8 hover:border-primary-300 transition-colors">
              <span className="flex h-2 w-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
              Vagas abertas para novos projetos
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-8">
              {content.hero.titlePart1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">{content.hero.titleHighlight}.</span>
            </h1>

            <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {content.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                onClick={(e) => scrollToSection(e, 'contato')}
                variant="primary"
                className="h-14 px-8 text-lg rounded-full shadow-lg shadow-primary-500/25 w-full sm:w-auto hover:scale-105 transform transition-all duration-300"
              >
                Quero Meu Orçamento
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              <Button
                onClick={(e) => scrollToSection(e, 'exemplos')}
                variant="outline"
                className="h-14 px-8 text-lg rounded-full w-full sm:w-auto hover:bg-white hover:text-primary-600 hover:border-primary-200"
              >
                Ver Exemplos
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-y-4 gap-x-8 text-sm font-medium text-slate-500">
              <div className="flex items-center">
                <div className="bg-green-100 p-1 rounded-full mr-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                </div>
                Sem custos ocultos
              </div>
              <div className="flex items-center">
                <div className="bg-green-100 p-1 rounded-full mr-2">
                  <Zap className="h-3.5 w-3.5 text-green-600" />
                </div>
                Entrega acelerada
              </div>
            </div>
          </motion.div>

          {/* Hero Image / Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:w-1/2 w-full perspective-1000"
          >
            <div className="relative group">
              {/* Decorative background element behind phone */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-600 to-indigo-400 rounded-[2.5rem] rotate-3 transform scale-95 opacity-20 blur-2xl group-hover:rotate-6 transition-transform duration-700"></div>

              <div className="relative bg-white rounded-[2rem] p-3 shadow-2xl border border-slate-100 transform transition-transform duration-500 hover:-translate-y-2">
                <div className="aspect-[4/3] rounded-[1.5rem] overflow-hidden relative bg-slate-900">
                  {/* Mockup UI Header */}
                  <div className="absolute top-0 w-full h-12 bg-slate-800/50 backdrop-blur-md flex items-center px-6 space-x-2 z-10 border-b border-white/10">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>

                  <img
                    src={content.hero.image_url || "https://picsum.photos/seed/mobileapp/800/600"}
                    alt="Mobile App Preview"
                    className="object-cover w-full h-full opacity-90 group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Floating Metric Cards */}
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                    <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/40 flex items-center gap-3 animate-in slide-in-from-bottom-5 duration-700 delay-300">
                      <div className="bg-green-100 p-2.5 rounded-xl">
                        <TrendingUp className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 leading-none">Vendas +30%</p>
                        <p className="text-[10px] uppercase font-bold text-slate-400 mt-1 tracking-wide">Crescimento</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};