import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from './Button';
import { useContent } from '../context/ContentContext';
import { CheckCircle2, MessageSquare, ShieldCheck, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

type FormData = {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  description: string;
};

export const ContactForm: React.FC = () => {
  const { content } = useContent();
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    // Simulação de envio
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Briefing Recebido:", data);
    setIsLoading(false);
    setIsSubmitted(true);
    reset();
  };

  return (
    <section id="contato" className="py-24 bg-slate-900 relative overflow-hidden scroll-mt-20">
      {/* Modern Gradient Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary-600/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="glass-dark rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-white/10">

          {/* CTA Side */}
          <div className="p-10 lg:p-16 lg:w-5/12 bg-gradient-to-br from-primary-900/50 to-slate-900/50 flex flex-col justify-between">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-white tracking-tight">{content.contact.title}</h2>
              <p className="text-slate-300 mb-8 text-lg leading-relaxed">
                {content.contact.subtitle}
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center">
                <div className="bg-primary-500/20 p-3 rounded-xl mr-4">
                  <Clock className="text-primary-400 w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Análise Prévia</h4>
                  <p className="text-slate-400 text-sm">Estudamos sua ideia antes da call</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="bg-primary-500/20 p-3 rounded-xl mr-4">
                  <MessageSquare className="text-primary-400 w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Consultoria Inclusa</h4>
                  <p className="text-slate-400 text-sm">Entendemos seu negócio</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="bg-primary-500/20 p-3 rounded-xl mr-4">
                  <ShieldCheck className="text-primary-400 w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">NDAs Disponíveis</h4>
                  <p className="text-slate-400 text-sm">Sua ideia está protegida</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="p-10 lg:p-16 lg:w-7/12 bg-white/5 backdrop-blur-sm">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-10"
              >
                <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="h-12 w-12 text-green-400" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">Sucesso!</h3>
                <p className="text-slate-300 text-lg mb-8">Recebemos os detalhes do seu projeto. Nosso gestor entrará em contato em breve já com uma análise inicial.</p>
                <Button variant="outline" onClick={() => setIsSubmitted(false)} className="border-slate-600 text-white hover:bg-white hover:text-slate-900">
                  Enviar outro projeto
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-1.5">Nome Completo</label>
                    <input
                      id="name"
                      type="text"
                      {...register("name", { required: "Nome é obrigatório" })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                      placeholder="Seu nome"
                    />
                    {errors.name && <span className="text-red-400 text-xs mt-1 block">{errors.name.message}</span>}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-300 mb-1.5">WhatsApp</label>
                    <input
                      id="phone"
                      type="tel"
                      {...register("phone", { required: "Telefone é obrigatório" })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                      placeholder="(00) 00000-0000"
                    />
                    {errors.phone && <span className="text-red-400 text-xs mt-1 block">{errors.phone.message}</span>}
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-1.5">Email Profissional</label>
                  <input
                    id="email"
                    type="email"
                    {...register("email", {
                      required: "Email é obrigatório",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Email inválido"
                      }
                    })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                    placeholder="voce@empresa.com"
                  />
                  {errors.email && <span className="text-red-400 text-xs mt-1 block">{errors.email.message}</span>}
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="projectType" className="block text-sm font-medium text-slate-300 mb-1.5">Tipo de Projeto</label>
                    <div className="relative">
                      <select
                        id="projectType"
                        {...register("projectType")}
                        className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none appearance-none transition-all"
                      >
                        <option value="ecommerce">E-commerce / Delivery</option>
                        <option value="booking">Agendamento de Serviços</option>
                        <option value="catalog">Catálogo de Produtos</option>
                        <option value="content">App de Conteúdo</option>
                        <option value="other">Outro / Não sei ainda</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                        <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="budget" className="block text-sm font-medium text-slate-300 mb-1.5">Investimento Estimado</label>
                    <div className="relative">
                      <select
                        id="budget"
                        {...register("budget")}
                        className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none appearance-none transition-all"
                      >
                        <option value="mvp-start">Até R$ 5.000 (MVP Start)</option>
                        <option value="mvp-pro">R$ 5.000 - R$ 10.000</option>
                        <option value="scale">Acima de R$ 10.000</option>
                        <option value="unknown">Não tenho certeza</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                        <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-slate-300 mb-1.5">
                    Conte um pouco sobre sua ideia <span className="text-slate-500 font-normal">(Opcional)</span>
                  </label>
                  <textarea
                    id="description"
                    rows={4}
                    {...register("description")}
                    className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Ex: Gostaria de um aplicativo para minha pizzaria onde os clientes pudessem montar seus pedidos..."
                  ></textarea>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  fullWidth
                  className="h-14 text-lg font-bold shadow-lg shadow-primary-900/50 mt-2 rounded-xl"
                  isLoading={isLoading}
                >
                  SOLICITAR ANÁLISE DO PROJETO
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};