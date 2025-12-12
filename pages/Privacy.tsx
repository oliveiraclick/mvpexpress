
import React from 'react';
import { Lock, ShieldCheck } from 'lucide-react';

export const Privacy: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center p-3 bg-slate-200 rounded-full text-slate-600 mb-4">
                <Lock size={24} />
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">Política de Privacidade</h1>
             <p className="text-slate-500">Em conformidade com a LGPD</p>
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 prose prose-slate max-w-none text-slate-600">
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-8 rounded-r-lg">
                <p className="text-blue-700 font-medium m-0">
                    Sua privacidade é nossa prioridade. Esta política descreve como coletamos, usamos e protegemos suas informações pessoais.
                </p>
            </div>

            <h3 className="text-2xl font-bold text-slate-900 mb-4">1. Coleta de Dados</h3>
            <p className="mb-6">
                Coletamos apenas as informações necessárias para a prestação de nossos serviços e comunicação comercial. Isso pode incluir:
                <ul className="list-disc pl-5 mt-2 space-y-2">
                    <li><strong>Dados de Identificação:</strong> Nome, e-mail, telefone/WhatsApp.</li>
                    <li><strong>Dados do Projeto:</strong> Informações sobre sua empresa e ideia de aplicativo.</li>
                    <li><strong>Dados de Navegação:</strong> Cookies anônimos para análise de desempenho do site.</li>
                </ul>
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mb-4">2. Uso das Informações</h3>
            <p className="mb-6">
                Utilizamos seus dados para:
                <ul className="list-disc pl-5 mt-2 space-y-2">
                    <li>Elaborar orçamentos e propostas comerciais solicitadas por você.</li>
                    <li>Entrar em contato para agendar reuniões ou tirar dúvidas.</li>
                    <li>Melhorar a experiência de navegação em nosso site.</li>
                </ul>
                <strong className="block mt-2">Não vendemos nem compartilhamos seus dados com terceiros para fins de marketing.</strong>
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mb-4">3. Segurança</h3>
            <p className="mb-6">
                Adotamos medidas técnicas e organizacionais adequadas para proteger seus dados pessoais contra acesso não autorizado, alteração, divulgação ou destruição. Utilizamos criptografia (SSL) em nosso site e sistemas seguros de armazenamento.
            </p>

             <h3 className="text-2xl font-bold text-slate-900 mb-4">4. Seus Direitos (LGPD)</h3>
            <p className="mb-6">
                Você tem o direito de:
                <ul className="list-disc pl-5 mt-2 space-y-2">
                    <li>Solicitar acesso aos dados que temos sobre você.</li>
                    <li>Solicitar a correção de dados incompletos ou incorretos.</li>
                    <li>Solicitar a exclusão de seus dados de nossa base (exceto quando a retenção for exigida por lei).</li>
                </ul>
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mb-4">5. Cookies</h3>
            <p className="mb-6">
                Utilizamos cookies essenciais para o funcionamento do site e cookies analíticos para entender como os usuários interagem com nosso conteúdo. Você pode gerenciar as preferências de cookies nas configurações do seu navegador.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mb-4">6. Alterações</h3>
            <p>
                Podemos atualizar esta política periodicamente. Recomendamos revisar esta página regularmente.
            </p>
        </div>
      </div>
    </div>
  );
};
