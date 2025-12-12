import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { supabase } from '../src/lib/supabase';

// 1. Interfaces
const safeParse = (data: any, fallback: any = []) => {
  if (!data) return fallback;
  if (typeof data !== 'string') return data;
  try {
    return JSON.parse(data);
  } catch (e) {
    console.warn('JSON Parse Error:', e);
    return fallback;
  }
};

export interface HeroContent {
  id?: number;
  titlePart1: string;
  titleHighlight: string;
  subtitle: string;
  image_url?: string;
}

export interface ComparisonItem {
  id?: number;
  title_traditional: string;
  items_traditional: string[];
  title_new: string;
  items_new: string[];
}

export interface BenefitItem {
  id?: number;
  title: string;
  description: string;
  icon_name: string;
  display_order: number;
}

export interface ProcessStep {
  id?: number;
  title: string;
  description: string;
  icon_name: string;
  step_number: number;
}

export interface CTAContent {
  id?: number;
  title: string;
  subtitle: string;
  button_text: string;
}

export interface Plan {
  id: string;
  name: string;
  description: string;
  price: string;
  features: string[];
  highlight: boolean;
  color: string;
}

export interface Testimonial {
  id?: number;
  name: string;
  role: string;
  content: string;
  avatar_url: string;
}

export interface FAQItem {
  id?: number;
  question: string;
  answer: string;
  display_order: number;
}

export interface ContactContent {
  id?: number;
  title: string;
  subtitle: string;
  whatsapp_number?: string;
  email_contact?: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
}

export interface SiteSettings {
  id?: number;
  logo_url: string;
  site_name: string;
}

export interface SiteContent {
  hero: HeroContent;
  comparison: ComparisonItem;
  benefits: BenefitItem[];
  process: ProcessStep[];
  cta: CTAContent;
  plans: Plan[];
  testimonials: Testimonial[];
  faq: FAQItem[];
  contact: ContactContent;
  projects: Project[];
  settings: SiteSettings;
}

// 2. Default Data
const defaultContent: SiteContent = {
  hero: {
    titlePart1: "Seu App Profissional em",
    titleHighlight: "Semanas",
    subtitle: "Chega de perder vendas. Desenvolvemos o MVP que sua empresa precisa para crescer de forma rápida, acessível e digital.",
    image_url: "https://picsum.photos/seed/mobileapp/800/600"
  },
  comparison: {
    title_traditional: "Modelo Tradicional",
    items_traditional: [
      "Custos acima de R$ 30k (inviável)",
      "Meses de espera sem ver nada pronto",
      "Excesso de funções inúteis"
    ],
    title_new: "Modelo Desenvolve Mais",
    items_new: [
      "Investimento acessível e focado",
      "Lançamento em poucas semanas",
      "Evolução baseada em feedback real"
    ]
  },
  benefits: [
    { title: 'Preço Acessível', description: 'Tecnologia de ponta estruturada para caber no orçamento da sua PME sem comprometer a qualidade.', icon_name: 'DollarSign', display_order: 1 },
    { title: 'Entrega Rápida', description: 'Do conceito ao lançamento em poucas semanas. Não espere meses para digitalizar seu negócio.', icon_name: 'Zap', display_order: 2 },
    { title: 'Foco no Essencial', description: 'Desenvolvemos apenas as funcionalidades que geram valor real e imediato para o seu cliente.', icon_name: 'Target', display_order: 3 },
    { title: 'Identidade Própria', description: 'Solução 100% personalizada com a identidade visual da sua empresa para fortalecer sua marca.', icon_name: 'Palette', display_order: 4 },
  ],
  process: [
    { title: 'Alinhamento & Estratégia', description: 'Entendemos sua ideia, definimos o público-alvo e listamos apenas as funcionalidades essenciais para o MVP.', icon_name: 'Lightbulb', step_number: 1 },
    { title: 'Design & Protótipo', description: 'Criamos o visual do seu app. Você aprova cada tela antes de escrevermos uma linha de código.', icon_name: 'PenTool', step_number: 2 },
    { title: 'Desenvolvimento Ágil', description: 'Nossa equipe constrói seu sistema usando tecnologias modernas, focando em segurança e performance.', icon_name: 'Code2', step_number: 3 },
    { title: 'Lançamento & Testes', description: 'Publicamos seu app ou site. Entregamos tudo pronto para você começar a vender e validar sua ideia.', icon_name: 'Rocket', step_number: 4 },
  ],
  cta: {
    title: "Não deixe para depois o crescimento da sua empresa.",
    subtitle: "Junte-se a outros empreendedores que já digitalizaram seus negócios com o Desenvolve Mais.",
    button_text: "Quero meu Orçamento"
  },
  plans: [
    {
      id: "start",
      name: "MVP Start",
      description: "Ideal para validar ideias de forma rápida e econômica.",
      price: "3.500",
      features: ["Web App (PWA) Responsivo", "Painel Administrativo Básico", "Até 3 Funcionalidades Principais", "Design Baseado em Templates", "Entrega em 2 a 3 semanas"],
      highlight: false,
      color: "slate"
    },
    {
      id: "pro",
      name: "MVP Pro",
      description: "A escolha certa para negócios que buscam crescimento.",
      price: "7.900",
      features: ["App Nativo (Android & iOS)", "Painel Admin Completo", "Até 6 Funcionalidades Principais", "Integração de Pagamentos", "Design Personalizado da Marca", "Entrega em 4 a 5 semanas"],
      highlight: true,
      color: "primary"
    },
    {
      id: "scale",
      name: "Scale / Custom",
      description: "Para projetos maduros que precisam de escala.",
      price: "Consulte",
      features: ["Plataforma Multi-usuário", "API Personalizada", "Funcionalidades Ilimitadas", "Integrações Externas (ERP/CRM)", "Suporte Prioritário", "Arquitetura Escalável"],
      highlight: false,
      color: "slate"
    }
  ],
  testimonials: [
    { name: "João Silva", role: "CEO da Tech", content: "Excelente trabalho, entregaram antes do prazo!", avatar_url: "https://i.pravatar.cc/150?u=1" }
  ],
  faq: [
    { id: 1, question: "Quanto tempo demora?", answer: "Em média 3 a 5 semanas.", display_order: 1 },
    { id: 2, question: "Quais tecnologias usam?", answer: "React, Node.js e Supabase - o padrão moderno do mercado.", display_order: 2 },
    { id: 3, question: "O código é meu?", answer: "Sim! Após a entrega e pagamento final, você recebe todo o código-fonte e acesso total ao projeto.", display_order: 3 },
    { id: 4, question: "Preciso pagar mensalidade?", answer: "Não para nós! O desenvolvimento é pagamento único. Você terá apenas os custos básicos de hospedagem (geralmente menos de R$ 50/mês).", display_order: 4 },
    { id: 5, question: "Funciona em iPhone e Android?", answer: "Sim. Nossos MVPs são Web Apps Progressivos (PWA) que funcionam em qualquer dispositivo sem precisar das lojas de aplicativos inicialmente.", display_order: 5 }
  ],
  contact: {
    title: "Tire sua ideia do papel",
    subtitle: "Preencha o formulário e receba um orçamento.",
    whatsapp_number: "5511999999999",
    email_contact: "contato@desenvolvemais.com"
  },
  projects: [
    {
      id: 1,
      title: 'Hortifruti Delivery',
      category: 'E-commerce Simples',
      description: 'App de pedidos para loja de bairro. Aumentou 30% a fidelidade e reduziu erros de pedido no WhatsApp.',
      image: 'https://picsum.photos/seed/fruitshop/600/400',
    },
    {
      id: 2,
      title: 'Studio Bella',
      category: 'Agendamento de Serviços',
      description: 'Web App para salão de beleza. Clientes agendam 24h por dia, otimizando a agenda da equipe.',
      image: 'https://picsum.photos/seed/salon/600/400',
    },
    {
      id: 3,
      title: 'TechNews Pro',
      category: 'Conteúdo & Fidelidade',
      description: 'App de conteúdo para nicho específico. Engajamento direto via notificações push e maior autoridade.',
      image: 'https://picsum.photos/seed/technews/600/400',
    },
  ],

  settings: {
    logo_url: "/pwa-192x192.png",
    site_name: "Desenvolve Mais"
  }
};

// 3. Context Interface
interface ContentContextType {
  content: SiteContent;
  updateHero: (data: HeroContent) => Promise<void>;
  updateComparison: (data: ComparisonItem) => Promise<void>;
  updateBenefits: (data: BenefitItem[]) => Promise<void>;
  updateProcess: (data: ProcessStep[]) => Promise<void>;
  updateCTA: (data: CTAContent) => Promise<void>;
  updatePlans: (data: Plan[]) => Promise<void>;
  updateTestimonials: (data: Testimonial[]) => Promise<void>;
  updateFAQ: (data: FAQItem[]) => Promise<void>;
  updateContact: (data: ContactContent) => Promise<void>;
  updateProjects: (data: Project[]) => Promise<void>;
  updateSettings: (data: SiteSettings) => Promise<void>;
  resetContent: () => void;
  isLoading: boolean;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [isLoading, setIsLoading] = useState(true);

  // FETCH
  const fetchContent = async () => {
    setIsLoading(true);
    try {
      const { data: hero } = await supabase.from('hero_content').select('*').single();
      const { data: comparison } = await supabase.from('comparison_content').select('*').single();
      const { data: benefits } = await supabase.from('benefits_items').select('*').order('display_order');
      const { data: process } = await supabase.from('process_steps').select('*').order('step_number');
      const { data: cta } = await supabase.from('cta_content').select('*').single();
      const { data: plans } = await supabase.from('plans').select('*').order('price');
      const { data: testimonials } = await supabase.from('testimonials').select('*');
      // const { data: faq } = await supabase.from('faq_items').select('*').order('display_order');
      const faq = null; // Force use of local defaults with 6 items
      const { data: contact } = await supabase.from('contact_content').select('*').single();
      const { data: projects } = await supabase.from('projects').select('*').order('id');
      const { data: settings } = await supabase.from('site_settings').select('*').single();

      setContent(prev => ({
        hero: hero ? { id: hero.id, titlePart1: hero.title_part1, titleHighlight: hero.title_highlight, subtitle: hero.subtitle, image_url: hero.image_url } : prev.hero,
        comparison: comparison ? {
          id: comparison.id,
          title_traditional: comparison.title_traditional,
          items_traditional: (typeof comparison.items_traditional === 'string' ? JSON.parse(comparison.items_traditional) : comparison.items_traditional) || [],
          title_new: comparison.title_new,
          items_new: (typeof comparison.items_new === 'string' ? JSON.parse(comparison.items_new) : comparison.items_new) || []
        } : prev.comparison,
        benefits: benefits && benefits.length > 0 ? benefits : prev.benefits,
        process: process && process.length > 0 ? process : prev.process,
        cta: cta ? { id: cta.id, title: cta.title, subtitle: cta.subtitle, button_text: cta.button_text } : prev.cta,
        plans: plans && plans.length > 0 ? plans.map((p: any) => ({ ...p, features: safeParse(p.features) })) : prev.plans,
        testimonials: testimonials && testimonials.length > 0 ? testimonials : prev.testimonials,
        faq: faq && faq.length > 0 ? faq : prev.faq,
        contact: contact ? { id: contact.id, title: contact.title, subtitle: contact.subtitle, whatsapp_number: contact.whatsapp_number, email_contact: contact.email_contact } : prev.contact,
        projects: projects && projects.length > 0 ? projects : prev.projects,
        settings: settings ? { id: settings.id, logo_url: settings.logo_url, site_name: settings.site_name } : prev.settings,
      }));
    } catch (error) {
      console.error('Error fetching content:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchContent();
  }, []);

  // UPDATE FUNCTIONS
  const updateHero = async (data: HeroContent) => {
    const payload = { title_part1: data.titlePart1, title_highlight: data.titleHighlight, subtitle: data.subtitle, image_url: data.image_url };
    if (data.id) {
      await supabase.from('hero_content').update(payload).eq('id', data.id);
    } else {
      const { data: ins } = await supabase.from('hero_content').insert(payload).select().single();
      if (ins) data.id = ins.id;
    }
    setContent(prev => ({ ...prev, hero: data }));
  };

  const updateComparison = async (data: ComparisonItem) => {
    const payload = { title_traditional: data.title_traditional, items_traditional: JSON.stringify(data.items_traditional), title_new: data.title_new, items_new: JSON.stringify(data.items_new) };
    if (data.id) await supabase.from('comparison_content').update(payload).eq('id', data.id);
    else { const { data: ins } = await supabase.from('comparison_content').insert(payload).select().single(); if (ins) data.id = ins.id; }
    setContent(prev => ({ ...prev, comparison: data }));
  };

  const updateBenefits = async (data: BenefitItem[]) => {
    // Upsert logic for MVP: just update state + upsert all
    const updates = data.map(b => ({ id: b.id, title: b.title, description: b.description, icon_name: b.icon_name, display_order: b.display_order }));
    await supabase.from('benefits_items').upsert(updates);
    setContent(prev => ({ ...prev, benefits: data }));
    fetchContent(); // refresh to get IDs
  };

  const updateProcess = async (data: ProcessStep[]) => {
    const updates = data.map(p => ({ id: p.id, title: p.title, description: p.description, icon_name: p.icon_name, step_number: p.step_number }));
    await supabase.from('process_steps').upsert(updates);
    setContent(prev => ({ ...prev, process: data }));
    fetchContent();
  };

  const updateCTA = async (data: CTAContent) => {
    const payload = { title: data.title, subtitle: data.subtitle, button_text: data.button_text };
    if (data.id) await supabase.from('cta_content').update(payload).eq('id', data.id);
    else { const { data: ins } = await supabase.from('cta_content').insert(payload).select().single(); if (ins) data.id = ins.id; }
    setContent(prev => ({ ...prev, cta: data }));
  };

  const updatePlans = async (data: Plan[]) => {
    const updates = data.map(p => ({ id: p.id, name: p.name, description: p.description, price: p.price, features: JSON.stringify(p.features), highlight: p.highlight, color: p.color }));
    await supabase.from('plans').upsert(updates);
    setContent(prev => ({ ...prev, plans: data }));
  };

  const updateTestimonials = async (data: Testimonial[]) => {
    // For deleting, we would need to check diff. For now, simple upsert of active ones.
    const updates = data.map(t => ({ id: t.id, name: t.name, role: t.role, content: t.content, avatar_url: t.avatar_url }));
    await supabase.from('testimonials').upsert(updates);
    setContent(prev => ({ ...prev, testimonials: data }));
    fetchContent();
  };

  const updateFAQ = async (data: FAQItem[]) => {
    const updates = data.map(f => ({ id: f.id, question: f.question, answer: f.answer, display_order: f.display_order }));
    await supabase.from('faq_items').upsert(updates);
    setContent(prev => ({ ...prev, faq: data }));
    fetchContent();
  };

  const updateContact = async (data: ContactContent) => {
    const payload = { title: data.title, subtitle: data.subtitle, whatsapp_number: data.whatsapp_number, email_contact: data.email_contact };
    if (data.id) await supabase.from('contact_content').update(payload).eq('id', data.id);
    else { const { data: ins } = await supabase.from('contact_content').insert(payload).select().single(); if (ins) data.id = ins.id; }
    setContent(prev => ({ ...prev, contact: data }));
  };

  const updateProjects = async (data: Project[]) => {
    const updates = data.map(p => ({ id: p.id, title: p.title, category: p.category, description: p.description, image: p.image }));
    await supabase.from('projects').upsert(updates);
    setContent(prev => ({ ...prev, projects: data }));
    fetchContent();
  };

  const updateSettings = async (data: SiteSettings) => {
    const payload = { logo_url: data.logo_url, site_name: data.site_name };
    if (data.id) await supabase.from('site_settings').update(payload).eq('id', data.id);
    else { const { data: ins } = await supabase.from('site_settings').insert(payload).select().single(); if (ins) data.id = ins.id; }
    setContent(prev => ({ ...prev, settings: data }));
  };

  const resetContent = () => { fetchContent(); };

  return (
    <ContentContext.Provider value={{
      content,
      updateHero,
      updateComparison,
      updateBenefits,
      updateProcess,
      updateCTA,
      updatePlans,
      updateTestimonials,
      updateFAQ,
      updateContact,
      updateProjects,
      updateSettings,
      resetContent,
      isLoading
    }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) throw new Error('useContent must be used within a ContentProvider');
  return context;
};