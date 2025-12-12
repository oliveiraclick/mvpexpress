import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Smartphone, Globe, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './Button';
import { useNavigate, useLocation } from 'react-router-dom';
import { useContent } from '../context/ContentContext';

export const Showcase: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();
  const { content } = useContent();
  const projects = content.projects;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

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

  // Guard clause if no projects
  if (projects.length === 0) return null;

  return (
    <section id="exemplos" className="py-20 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold sm:text-4xl mb-4">
              Veja o Que Você Está Perdendo
            </h2>
            <p className="text-slate-400 text-lg">
              Inspire-se com alguns dos MVPs que já transformaram pequenos negócios.
            </p>
          </div>
          
          <div className="flex space-x-2 mt-6 md:mt-0">
            <button 
              onClick={prevSlide}
              className="p-3 rounded-full bg-slate-800 hover:bg-slate-700 transition-colors border border-slate-700"
              aria-label="Previous slide"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={nextSlide}
              className="p-3 rounded-full bg-primary-600 hover:bg-primary-700 transition-colors border border-primary-500"
              aria-label="Next slide"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 gap-8 items-center bg-slate-800 rounded-2xl p-6 md:p-12 border border-slate-700"
            >
              <div className="order-2 md:order-1 space-y-6">
                <span className="inline-block px-3 py-1 bg-primary-900 text-primary-200 text-xs font-bold uppercase tracking-wider rounded-full">
                  {projects[currentIndex].category}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold">{projects[currentIndex].title}</h3>
                <p className="text-slate-300 text-lg leading-relaxed">
                  "{projects[currentIndex].description}"
                </p>
                <div className="flex items-center space-x-4 pt-4">
                  <div className="flex items-center text-slate-400 text-sm">
                    <Smartphone size={16} className="mr-2" />
                    App iOS & Android
                  </div>
                  <div className="flex items-center text-slate-400 text-sm">
                    <Globe size={16} className="mr-2" />
                    Web Admin
                  </div>
                </div>
              </div>
              
              <div className="order-1 md:order-2 relative h-64 md:h-80 w-full rounded-xl overflow-hidden shadow-2xl">
                <img 
                  src={projects[currentIndex].image} 
                  alt={projects[currentIndex].title}
                  className="absolute inset-0 w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-12 text-center">
            <p className="text-slate-300 mb-6 font-medium text-lg">Quer um desses com a sua marca?</p>
            <Button 
                onClick={handleScrollToContact}
                variant="outline" 
                className="h-12 px-8 rounded-full border-2 bg-transparent text-white border-white hover:bg-white hover:text-slate-900 transition-colors duration-300 font-bold tracking-wide"
            >
                CRIAR MEU MVP AGORA <ArrowRight size={18} className="ml-2" />
            </Button>
        </div>
      </div>
    </section>
  );
};