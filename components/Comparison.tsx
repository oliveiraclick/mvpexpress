
import React from 'react';
import { Check, X } from 'lucide-react';

const comparisonData = [
  { label: "Custo", free: "Variável", agency: "Muito Alto (>30k)", us: "Acessível e Fixo" },
  { label: "Tempo de Entrega", free: "Incerto", agency: "Lento (Meses)", us: "Rápido (Semanas)" },
  { label: "Qualidade do Código", free: "Varia muito", agency: "Alta", us: "Profissional" },
  { label: "Suporte Pós-Lançamento", free: "Difícil contato", agency: "Cobrado à parte", us: "30 Dias Grátis" },
  { label: "Foco no Negócio (Consultoria)", free: false, agency: true, us: true },
  { label: "Propriedade Intelectual", free: true, agency: true, us: true },
];

export const Comparison: React.FC = () => {
  const renderValue = (value: boolean | string, isPrimary: boolean) => {
    if (typeof value === 'boolean') {
      return value ? (
        <div className={`p-1 rounded-full ${isPrimary ? 'bg-primary-100' : 'bg-slate-100'}`}>
           <Check size={16} className={isPrimary ? "text-primary-600" : "text-slate-500"} />
        </div>
      ) : (
        <X size={20} className="text-red-400" />
      );
    }
    return <span>{value}</span>;
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-primary-600 font-bold tracking-wide uppercase mb-2">Por que somos diferentes</h2>
          <p className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Compare e decida com segurança
          </p>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            Não somos uma agência cara e nem um freelancer sobrecarregado. Somos o equilíbrio ideal.
          </p>
        </div>

        {/* --- MOBILE VIEW: Cards --- */}
        <div className="md:hidden space-y-4">
          {comparisonData.map((row, idx) => (
            <div key={idx} className="bg-slate-50 rounded-2xl p-5 border border-slate-100 shadow-sm">
              <h3 className="font-bold text-slate-800 mb-4 text-center pb-2 border-b border-slate-200/60">
                {row.label}
              </h3>
              
              {/* Destaque MVP Express */}
              <div className="bg-white rounded-xl p-4 shadow-sm border border-primary-200 flex justify-between items-center mb-4 ring-2 ring-primary-50 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary-500"></div>
                <span className="font-bold text-primary-700 text-sm pl-2">MVP Express</span>
                <div className="font-bold text-primary-700 text-sm text-right flex items-center">
                  {renderValue(row.us, true)}
                </div>
              </div>

              {/* Comparação Secundária */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="flex flex-col items-center p-3 rounded-lg bg-white border border-slate-200">
                  <span className="font-semibold text-slate-400 mb-2 uppercase tracking-wide text-[10px]">Agências</span>
                  <div className="text-slate-600 font-medium text-center">
                     {renderValue(row.agency, false)}
                  </div>
                </div>
                <div className="flex flex-col items-center p-3 rounded-lg bg-white border border-slate-200">
                  <span className="font-semibold text-slate-400 mb-2 uppercase tracking-wide text-[10px]">Freelancers</span>
                   <div className="text-slate-600 font-medium text-center">
                     {renderValue(row.free, false)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* --- DESKTOP VIEW: Table --- */}
        <div className="hidden md:block overflow-x-auto pb-4">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-4 gap-4 mb-4 text-center">
              <div className="col-span-1 p-4"></div>
              <div className="col-span-1 p-6 bg-slate-50 rounded-t-2xl border-x border-t border-slate-200">
                <h3 className="font-bold text-slate-500">Freelancers</h3>
              </div>
              <div className="col-span-1 p-6 bg-slate-50 rounded-t-2xl border-x border-t border-slate-200">
                <h3 className="font-bold text-slate-500">Agências Grandes</h3>
              </div>
              <div className="col-span-1 p-6 bg-primary-600 rounded-t-2xl shadow-lg relative transform scale-105 origin-bottom z-10">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-yellow-400 text-slate-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                  Melhor Escolha
                </div>
                <h3 className="font-bold text-white text-xl">MVP Express</h3>
              </div>
            </div>

            <div className="space-y-2">
              {comparisonData.map((row, idx) => (
                <div key={idx} className="grid grid-cols-4 gap-4 items-center">
                  <div className="col-span-1 p-4 font-semibold text-slate-700 text-right">
                    {row.label}
                  </div>
                  
                  {/* Freelancer */}
                  <div className="col-span-1 p-4 text-center bg-slate-50 rounded-xl border border-slate-100 h-16 flex items-center justify-center text-slate-500 font-medium">
                     {renderValue(row.free, false)}
                  </div>

                  {/* Agency */}
                  <div className="col-span-1 p-4 text-center bg-slate-50 rounded-xl border border-slate-100 h-16 flex items-center justify-center text-slate-500 font-medium">
                     {renderValue(row.agency, false)}
                  </div>

                  {/* Us */}
                  <div className="col-span-1 p-4 text-center bg-primary-50 rounded-xl border-2 border-primary-100 h-16 flex items-center justify-center text-primary-700 font-bold shadow-sm relative z-10 transform scale-105">
                     {renderValue(row.us, true)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
