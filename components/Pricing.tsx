import React from 'react';
import { Check, ArrowRight, Star, ShieldCheck } from 'lucide-react';
import { Button } from './Button';
import { useNavigate, useLocation } from 'react-router-dom';
import { useContent } from '../context/ContentContext';

export const Pricing: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { content } = useContent();

  const handleSelectPlan = (e: React.MouseEvent) => {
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
    <section id="planos" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-100/50 skew-x-12 translate-x-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-base text-primary-600 font-bold tracking-wide uppercase mb-2">Investimento</h2>
          <p className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Planos Transparentes
          </p>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            Sem custos ocultos. Escolha o pacote que melhor se adapta ao momento do seu negócio.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-start mb-16">
          {content.plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-3xl p-8 transition-all duration-300 ${plan.highlight
                ? 'bg-white shadow-2xl scale-105 border-2 border-indigo-500 z-10'
                : 'bg-white shadow-lg border border-slate-100 hover:border-indigo-200'
                }`}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-indigo-600 text-white text-xs font-bold uppercase py-1 px-4 rounded-full flex items-center shadow-lg">
                    <Star size={12} className="mr-1 fill-white" /> Mais Popular
                  </span>
                </div>
              )}

              <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
              <p className="text-slate-500 text-sm mb-6 h-10">{plan.description}</p>

              <div className="mb-8">
                <span className="text-sm text-slate-400 font-medium">A partir de</span>
                <div className="flex items-baseline">
                  <span className="text-slate-900 font-bold text-lg mr-1">R$</span>
                  <span className="text-4xl font-extrabold text-slate-900 tracking-tight">{plan.price}</span>
                </div>
                <span className="text-xs text-green-600 font-semibold bg-green-50 px-2 py-0.5 rounded-full inline-block mt-2">
                  Pagamento Único (Parcelável)
                </span>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <div className={`p-0.5 rounded-full mr-3 mt-0.5 ${plan.highlight ? 'bg-primary-100' : 'bg-slate-100'}`}>
                      <Check size={14} className={plan.highlight ? 'text-primary-600' : 'text-slate-500'} />
                    </div>
                    <span className="text-slate-600 text-sm font-medium">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                onClick={handleSelectPlan}
                variant={plan.highlight ? 'primary' : 'outline'}
                fullWidth
                className={plan.highlight ? 'shadow-lg shadow-primary-500/30' : ''}
              >
                Selecionar {plan.name} <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>
          ))}
        </div>

        {/* Guarantee Badge */}
        <div className="max-w-3xl mx-auto bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center gap-6">
          <div className="bg-green-100 p-4 rounded-full flex-shrink-0">
            <ShieldCheck className="w-10 h-10 text-green-600" />
          </div>
          <div className="text-center md:text-left">
            <h4 className="text-lg font-bold text-slate-900 mb-1">Garantia de Suporte e Funcionamento</h4>
            <p className="text-slate-600 text-sm">
              Sabemos que imprevistos acontecem. Por isso, todos os nossos projetos incluem
              <strong className="text-slate-800"> 30 dias de suporte técnico gratuito</strong> após o lançamento para correção de bugs e dúvidas operacionais. Seu sucesso é nossa prioridade.
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-slate-400">
            * Valores estimados. O preço final depende da complexidade das funcionalidades escolhidas.
            <br /> Entre em contato para um orçamento exato.
          </p>
        </div>
      </div>
    </section>
  );
};