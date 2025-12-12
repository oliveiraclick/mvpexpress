
import React from 'react';
import { Shield, FileText } from 'lucide-react';

export const Terms: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center p-3 bg-slate-200 rounded-full text-slate-600 mb-4">
                <FileText size={24} />
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">Termos de Uso</h1>
            <p className="text-slate-500">Última atualização: {new Date().toLocaleDateString()}</p>
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 prose prose-slate max-w-none text-slate-600">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">1. Aceitação dos Termos</h3>
            <p className="mb-6">
                Ao acessar e utilizar os serviços do <strong>MVP Express</strong>, você concorda em cumprir e estar vinculado aos seguintes termos e condições de uso. Se você não concordar com qualquer parte destes termos, não deverá utilizar nossos serviços.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mb-4">2. Descrição do Serviço</h3>
            <p className="mb-6">
                O MVP Express fornece serviços de desenvolvimento de software, especificamente Produtos Mínimos Viáveis (MVPs), aplicativos web e móveis para pequenas e médias empresas. Os detalhes específicos, prazos e custos de cada projeto são definidos em contrato individual de prestação de serviços.
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mb-4">3. Propriedade Intelectual</h3>
            <p className="mb-6">
                Salvo disposição em contrário no contrato específico do projeto:
                <ul className="list-disc pl-5 mt-2 space-y-2">
                    <li><strong>Código Fonte:</strong> Após a quitação integral dos valores acordados, a propriedade intelectual e o código-fonte do software desenvolvido são transferidos para o CLIENTE.</li>
                    <li><strong>Metodologia:</strong> O MVP Express retém o direito sobre suas metodologias, bibliotecas de código pré-existentes e conhecimentos técnicos (know-how).</li>
                </ul>
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mb-4">4. Obrigações do Usuário</h3>
            <p className="mb-6">
                O usuário compromete-se a:
                <ul className="list-disc pl-5 mt-2 space-y-2">
                    <li>Fornecer informações verídicas e completas para o desenvolvimento do projeto.</li>
                    <li>Não utilizar os softwares desenvolvidos para fins ilegais ou não autorizados.</li>
                    <li>Respeitar os prazos de pagamento e feedback estipulados no cronograma.</li>
                </ul>
            </p>

             <h3 className="text-2xl font-bold text-slate-900 mb-4">5. Limitação de Responsabilidade</h3>
            <p className="mb-6">
                O MVP Express não se responsabiliza por:
                <ul className="list-disc pl-5 mt-2 space-y-2">
                    <li>Danos indiretos, incidentais ou consequentes decorrentes do uso do software.</li>
                    <li>Interrupções de serviço causadas por terceiros (ex: hospedagem, APIs externas).</li>
                    <li>Decisões de negócios tomadas com base no uso do software.</li>
                </ul>
            </p>

            <h3 className="text-2xl font-bold text-slate-900 mb-4">6. Contato</h3>
            <p>
                Para questões relacionadas a estes termos, entre em contato através do nosso formulário ou WhatsApp disponível no site.
            </p>
        </div>
      </div>
    </div>
  );
};
