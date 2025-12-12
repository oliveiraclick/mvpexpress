import React, { useState } from 'react';
import { useContent } from '../context/ContentContext';
import { Plus, Minus, MessageCircle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FAQ: React.FC = () => {
  const { content } = useContent();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleScrollToContact = () => {
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="faq" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-indigo-100 rounded-full blur-[80px] opacity-60"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-100 rounded-full blur-[100px] opacity-60"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header Centered */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-100 text-indigo-700 font-bold text-sm tracking-wide uppercase mb-6">
            Tira-Dúvidas
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
            Perguntas <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Frequentes</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Separamos as principais dúvidas de nossos clientes.
          </p>
        </div>

        {/* Accordion Centered */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {content.faq.map((faq, index) => (
            <div
              key={index}
              className={`group rounded-2xl transition-all duration-300 ${openIndex === index
                  ? 'bg-white shadow-xl ring-1 ring-indigo-100'
                  : 'bg-white/50 hover:bg-white border border-transparent hover:border-slate-200'
                }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-start justify-between p-6 text-left focus:outline-none"
              >
                <span className={`font-bold text-lg pr-8 transition-colors ${openIndex === index ? 'text-indigo-700' : 'text-slate-800 group-hover:text-indigo-600'
                  }`}>
                  {faq.question}
                </span>
                <span className={`flex-shrink-0 mt-1 transition-all duration-300 ${openIndex === index ? 'rotate-180 text-indigo-500' : 'rotate-0 text-slate-400 group-hover:text-indigo-400'
                  }`}>
                  {openIndex === index ? (
                    <Minus size={20} className="stroke-[3]" />
                  ) : (
                    <Plus size={20} className="stroke-[3]" />
                  )}
                </span>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-8 pt-0 text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Footer Support CTA Centered */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center justify-center p-1 bg-white rounded-full border border-slate-200 shadow-sm pr-6 hover:shadow-md transition-shadow cursor-pointer" onClick={handleScrollToContact}>
            <div className="bg-green-100 text-green-600 p-2 rounded-full mr-3">
              <MessageCircle size={20} />
            </div>
            <span className="font-medium text-slate-700 group-hover:text-indigo-600">Ainda tem dúvidas? <span className="text-indigo-600 font-bold">Fale no WhatsApp</span></span>
          </div>
        </div>
      </div>
    </section>
  );
};