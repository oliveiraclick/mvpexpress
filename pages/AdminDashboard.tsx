import React, { useState, useEffect } from 'react';
import { supabase } from '../src/lib/supabase';
import { useNavigate } from 'react-router-dom';
import { LogOut, Save, Plus, Trash2, Layout, List, Layers, CheckSquare, MessageSquare, DollarSign, Users, HelpCircle, Mail, Upload, Settings } from 'lucide-react';
import { useContent, HeroContent, ComparisonItem, BenefitItem, ProcessStep, CTAContent, Plan, Testimonial, FAQItem, ContactContent, Project, SiteSettings } from '../context/ContentContext';

const SectionTab: React.FC<{ active: boolean; onClick: () => void; icon: any; label: string }> = ({ active, onClick, icon: Icon, label }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${active ? 'bg-indigo-50 text-indigo-600 shadow-sm' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
      }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </button>
);

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const {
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
    resetContent
  } = useContent();

  const [activeTab, setActiveTab] = useState('hero');
  const [isSaving, setIsSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  // Local state for forms
  const [heroForm, setHeroForm] = useState<HeroContent>(content.hero);
  const [comparisonForm, setComparisonForm] = useState<ComparisonItem>(content.comparison);
  const [benefitsForm, setBenefitsForm] = useState<BenefitItem[]>(content.benefits);
  const [processForm, setProcessForm] = useState<ProcessStep[]>(content.process);
  const [ctaForm, setCtaForm] = useState<CTAContent>(content.cta);
  const [plansForm, setPlansForm] = useState<Plan[]>(content.plans);
  const [testimonialsForm, setTestimonialsForm] = useState<Testimonial[]>(content.testimonials);
  const [faqForm, setFaqForm] = useState<FAQItem[]>(content.faq);
  const [contactForm, setContactForm] = useState<ContactContent>(content.contact);
  const [projectsForm, setProjectsForm] = useState<Project[]>(content.projects);
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(content.settings || { logo_url: '', site_name: 'Desenvolve Mais' });

  // Sync state when content loads
  useEffect(() => {
    setHeroForm(content.hero);
    setComparisonForm(content.comparison);
    setBenefitsForm(content.benefits);
    setProcessForm(content.process);
    setCtaForm(content.cta);
    setPlansForm(content.plans);
    setTestimonialsForm(content.testimonials);
    setFaqForm(content.faq);
    setContactForm(content.contact);
    setSettingsForm(content.settings || { logo_url: '', site_name: 'Desenvolve Mais' });
  }, [content]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  const handleImageUpload = async (file: File): Promise<string | null> => {
    try {
      setUploadingImage(true);
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError, data } = await supabase.storage
        .from('site-images')
        .upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }

      const { data: { publicUrl } } = supabase.storage
        .from('site-images')
        .getPublicUrl(filePath);

      return publicUrl;
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Erro ao fazer upload da imagem.');
      return null;
    } finally {
      setUploadingImage(false);
    }
  };

  const saveAll = async () => {
    setIsSaving(true);
    try {
      // Save based on active tab or all? Let's save the active tab for specific actions, but "Save Changes" usually implies saving the current view.
      // To keep it simple and robust, we will save the CURRENT TAB's data.

      switch (activeTab) {
        case 'hero': await updateHero(heroForm); break;
        case 'comparison': await updateComparison(comparisonForm); break;
        case 'benefits': await updateBenefits(benefitsForm); break;
        case 'process': await updateProcess(processForm); break;
        case 'cta': await updateCTA(ctaForm); break;
        case 'plans': await updatePlans(plansForm); break;
        case 'testimonials': await updateTestimonials(testimonialsForm); break;
        case 'faq': await updateFAQ(faqForm); break;
        case 'contact': await updateContact(contactForm); break;
        case 'projects': await updateProjects(projectsForm); break;
        case 'settings': await updateSettings(settingsForm); break;
      }

      alert('Alterações salvas com sucesso!');
    } catch (error) {
      console.error('Erro ao salvar:', error);
      alert('Erro ao salvar alterações.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col fixed h-full z-10">
        <div className="p-6 border-b border-slate-100">
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Layout className="text-indigo-600" />
            Admin Panel
          </h1>
        </div>
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          <SectionTab active={activeTab === 'hero'} onClick={() => setActiveTab('hero')} icon={Layout} label="Hero (Capa)" />
          <SectionTab active={activeTab === 'comparison'} onClick={() => setActiveTab('comparison')} icon={List} label="Comparativo" />
          <SectionTab active={activeTab === 'benefits'} onClick={() => setActiveTab('benefits')} icon={CheckSquare} label="Benefícios" />
          <SectionTab active={activeTab === 'process'} onClick={() => setActiveTab('process')} icon={Layers} label="Processo" />
          <SectionTab active={activeTab === 'cta'} onClick={() => setActiveTab('cta')} icon={MessageSquare} label="Call to Action" />
          <SectionTab active={activeTab === 'plans'} onClick={() => setActiveTab('plans')} icon={DollarSign} label="Planos" />
          <SectionTab active={activeTab === 'testimonials'} onClick={() => setActiveTab('testimonials')} icon={Users} label="Depoimentos" />
          <SectionTab active={activeTab === 'faq'} onClick={() => setActiveTab('faq')} icon={HelpCircle} label="FAQ" />
          <SectionTab active={activeTab === 'contact'} onClick={() => setActiveTab('contact')} icon={Mail} label="Contato" />
          <SectionTab active={activeTab === 'projects'} onClick={() => setActiveTab('projects')} icon={Layout} label="Projetos" />
          <SectionTab active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} icon={Settings} label="Configurações" />
        </nav>
        <div className="p-4 border-t border-slate-100">
          <button onClick={handleLogout} className="w-full flex items-center justify-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
            <LogOut size={18} />
            <span>Sair</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 capitalize">{activeTab}</h2>
            <p className="text-slate-500">Gerencie o conteúdo desta seção</p>
          </div>
          <button
            onClick={saveAll}
            disabled={isSaving}
            className="flex items-center space-x-2 px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/20 disabled:opacity-70"
          >
            <Save size={20} />
            <span>{isSaving ? 'Salvando...' : 'Salvar Alterações'}</span>
          </button>
        </header>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 min-h-[500px]">

          {/* HERO FORM */}
          {activeTab === 'hero' && (
            <div className="space-y-6 max-w-2xl">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Título Parte 1</label>
                <input
                  type="text"
                  value={heroForm.titlePart1}
                  onChange={e => setHeroForm({ ...heroForm, titlePart1: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Destaque (Cor diferente)</label>
                <input
                  type="text"
                  value={heroForm.titleHighlight}
                  onChange={e => setHeroForm({ ...heroForm, titleHighlight: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 outline-none text-primary-600 font-bold"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Subtítulo</label>
                <textarea
                  value={heroForm.subtitle}
                  onChange={e => setHeroForm({ ...heroForm, subtitle: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 outline-none resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Imagem da Capa</label>
                <div className="flex items-center space-x-4">
                  {heroForm.image_url && <img src={heroForm.image_url} alt="Capa" className="w-32 h-20 object-cover rounded-lg border" />}
                  <label className="cursor-pointer flex items-center px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200">
                    <Upload size={18} className="mr-2" />
                    Upload Nova Imagem
                    <input type="file" className="hidden" accept="image/*" onChange={async (e) => {
                      if (e.target.files?.[0]) {
                        const url = await handleImageUpload(e.target.files[0]);
                        if (url) setHeroForm({ ...heroForm, image_url: url });
                      }
                    }} />
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* COMPARISON FORM */}
          {activeTab === 'comparison' && (
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-6 bg-red-50 rounded-xl border border-red-100">
                <h3 className="font-bold text-red-800 mb-4">Lado Tradicional (Ruim)</h3>
                <div className="mb-4">
                  <label className="block text-xs font-bold text-red-700 mb-1">Título</label>
                  <input
                    type="text"
                    value={comparisonForm.title_traditional}
                    onChange={e => setComparisonForm({ ...comparisonForm, title_traditional: e.target.value })}
                    className="w-full px-3 py-2 rounded border border-red-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-red-700 mb-2">Itens (Um por linha)</label>
                  {comparisonForm.items_traditional.map((item, idx) => (
                    <div key={idx} className="flex mb-2">
                      <input
                        type="text"
                        value={item}
                        onChange={e => {
                          const newItems = [...comparisonForm.items_traditional];
                          newItems[idx] = e.target.value;
                          setComparisonForm({ ...comparisonForm, items_traditional: newItems });
                        }}
                        className="w-full px-3 py-2 rounded border border-red-200 text-sm"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-green-50 rounded-xl border border-green-100">
                <h3 className="font-bold text-green-800 mb-4">Lado MVP Express (Bom)</h3>
                <div className="mb-4">
                  <label className="block text-xs font-bold text-green-700 mb-1">Título</label>
                  <input
                    type="text"
                    value={comparisonForm.title_new}
                    onChange={e => setComparisonForm({ ...comparisonForm, title_new: e.target.value })}
                    className="w-full px-3 py-2 rounded border border-green-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-green-700 mb-2">Itens (Um por linha)</label>
                  {comparisonForm.items_new.map((item, idx) => (
                    <div key={idx} className="flex mb-2">
                      <input
                        type="text"
                        value={item}
                        onChange={e => {
                          const newItems = [...comparisonForm.items_new];
                          newItems[idx] = e.target.value;
                          setComparisonForm({ ...comparisonForm, items_new: newItems });
                        }}
                        className="w-full px-3 py-2 rounded border border-green-200 text-sm"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* BENEFITS FORM */}
          {activeTab === 'benefits' && (
            <div className="space-y-6">
              {benefitsForm.map((benefit, idx) => (
                <div key={idx} className="p-4 border border-slate-200 rounded-lg flex gap-4 items-start bg-slate-50">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center border text-slate-400 font-bold shrink-0">
                    {idx + 1}
                  </div>
                  <div className="flex-1 space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        value={benefit.title}
                        onChange={(e) => {
                          const newBenefits = [...benefitsForm];
                          newBenefits[idx].title = e.target.value;
                          setBenefitsForm(newBenefits);
                        }}
                        className="px-3 py-2 border rounded" placeholder="Título"
                      />
                      <input
                        type="text"
                        value={benefit.icon_name}
                        onChange={(e) => {
                          const newBenefits = [...benefitsForm];
                          newBenefits[idx].icon_name = e.target.value;
                          setBenefitsForm(newBenefits);
                        }}
                        className="px-3 py-2 border rounded" placeholder="Nome do Ícone (Lucide)"
                      />
                    </div>
                    <textarea
                      value={benefit.description}
                      onChange={(e) => {
                        const newBenefits = [...benefitsForm];
                        newBenefits[idx].description = e.target.value;
                        setBenefitsForm(newBenefits);
                      }}
                      className="w-full px-3 py-2 border rounded" placeholder="Descrição" rows={2}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* PROCESS FORM */}
          {activeTab === 'process' && (
            <div className="space-y-6">
              {processForm.map((step, idx) => (
                <div key={idx} className="p-4 border border-slate-200 rounded-lg flex gap-4 items-start bg-slate-50">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold shrink-0">
                    {step.step_number}
                  </div>
                  <div className="flex-1 space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        value={step.title}
                        onChange={(e) => {
                          const newProcess = [...processForm];
                          newProcess[idx].title = e.target.value;
                          setProcessForm(newProcess);
                        }}
                        className="px-3 py-2 border rounded font-semibold" placeholder="Título da Etapa"
                      />
                      <input
                        type="text"
                        value={step.icon_name}
                        onChange={(e) => {
                          const newProcess = [...processForm];
                          newProcess[idx].icon_name = e.target.value;
                          setProcessForm(newProcess);
                        }}
                        className="px-3 py-2 border rounded text-sm text-slate-500" placeholder="Nome do Ícone"
                      />
                    </div>
                    <textarea
                      value={step.description}
                      onChange={(e) => {
                        const newProcess = [...processForm];
                        newProcess[idx].description = e.target.value;
                        setProcessForm(newProcess);
                      }}
                      className="w-full px-3 py-2 border rounded" placeholder="Descrição da etapa" rows={2}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* CTA FORM */}
          {activeTab === 'cta' && (
            <div className="space-y-6 max-w-2xl">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Título Principal</label>
                <input
                  type="text"
                  value={ctaForm.title}
                  onChange={e => setCtaForm({ ...ctaForm, title: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Subtítulo</label>
                <textarea
                  value={ctaForm.subtitle}
                  onChange={e => setCtaForm({ ...ctaForm, subtitle: e.target.value })}
                  rows={2}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 outline-none resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Texto do Botão</label>
                <input
                  type="text"
                  value={ctaForm.button_text}
                  onChange={e => setCtaForm({ ...ctaForm, button_text: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 outline-none"
                />
              </div>
            </div>
          )}

          {/* PLANS FORM */}
          {activeTab === 'plans' && (
            <div className="grid md:grid-cols-3 gap-6">
              {plansForm.map((plan, idx) => (
                <div key={plan.id} className="border rounded-xl p-4 bg-slate-50">
                  <div className="mb-2 font-bold text-center uppercase tracking-wide text-slate-500 text-xs">{plan.id}</div>
                  <input
                    type="text"
                    value={plan.name}
                    onChange={e => {
                      const newPlans = [...plansForm];
                      newPlans[idx].name = e.target.value;
                      setPlansForm(newPlans);
                    }}
                    className="w-full mb-2 px-2 py-1 border rounded text-lg font-bold text-center"
                  />
                  <div className="flex items-center justify-center mb-2">
                    <span className="text-slate-400 mr-1">R$</span>
                    <input
                      type="text"
                      value={plan.price}
                      onChange={e => {
                        const newPlans = [...plansForm];
                        newPlans[idx].price = e.target.value;
                        setPlansForm(newPlans);
                      }}
                      className="w-24 px-2 py-1 border rounded text-center font-bold"
                    />
                  </div>
                  <textarea
                    value={plan.description}
                    onChange={e => {
                      const newPlans = [...plansForm];
                      newPlans[idx].description = e.target.value;
                      setPlansForm(newPlans);
                    }}
                    className="w-full px-2 py-1 border rounded text-xs mb-4 text-center" rows={2}
                  />
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 block mb-1">Features (JSON Array)</label>
                    <textarea
                      value={JSON.stringify(plan.features, null, 2)}
                      onChange={e => {
                        try {
                          const parsed = JSON.parse(e.target.value);
                          const newPlans = [...plansForm];
                          newPlans[idx].features = parsed;
                          setPlansForm(newPlans);
                        } catch (err) {
                          // ignore json error while typing
                        }
                      }}
                      className="w-full px-2 py-1 border rounded text-xs font-mono h-32"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TESTIMONIALS FORM */}
          {activeTab === 'testimonials' && (
            <div className="space-y-6">
              {testimonialsForm.map((t, idx) => (
                <div key={idx} className="flex gap-4 p-4 border rounded-xl bg-slate-50">
                  <div className="w-16 h-16 bg-slate-200 rounded-full shrink-0 overflow-hidden relative group">
                    <img src={t.avatar_url || 'https://via.placeholder.com/150'} alt="Avatar" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/50 hidden group-hover:flex items-center justify-center cursor-pointer">
                      <Upload className="text-white w-6 h-6" />
                    </div>
                  </div>
                  <div className="flex-1 space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        value={t.name}
                        onChange={e => {
                          const newTestimonials = [...testimonialsForm];
                          newTestimonials[idx].name = e.target.value;
                          setTestimonialsForm(newTestimonials);
                        }}
                        className="px-3 py-2 border rounded" placeholder="Nome do Cliente"
                      />
                      <input
                        type="text"
                        value={t.role}
                        onChange={e => {
                          const newTestimonials = [...testimonialsForm];
                          newTestimonials[idx].role = e.target.value;
                          setTestimonialsForm(newTestimonials);
                        }}
                        className="px-3 py-2 border rounded" placeholder="Cargo / Empresa"
                      />
                    </div>
                    <textarea
                      value={t.content}
                      onChange={e => {
                        const newTestimonials = [...testimonialsForm];
                        newTestimonials[idx].content = e.target.value;
                        setTestimonialsForm(newTestimonials);
                      }}
                      className="w-full px-3 py-2 border rounded" rows={2} placeholder="Depoimento"
                    />
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={t.avatar_url}
                        onChange={e => {
                          const newTestimonials = [...testimonialsForm];
                          newTestimonials[idx].avatar_url = e.target.value;
                          setTestimonialsForm(newTestimonials);
                        }}
                        className="flex-1 px-3 py-2 border rounded text-xs text-slate-500" placeholder="URL da Imagem (ou use o upload)"
                      />
                      <label className="cursor-pointer bg-slate-200 p-2 rounded hover:bg-slate-300">
                        <Upload size={16} />
                        <input type="file" className="hidden" onChange={async (e) => {
                          if (e.target.files?.[0]) {
                            const url = await handleImageUpload(e.target.files[0]);
                            if (url) {
                              const newTestimonials = [...testimonialsForm];
                              newTestimonials[idx].avatar_url = url;
                              setTestimonialsForm(newTestimonials);
                            }
                          }
                        }} />
                      </label>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      const newTestimonials = testimonialsForm.filter((_, i) => i !== idx);
                      setTestimonialsForm(newTestimonials);
                    }}
                    className="p-2 text-red-400 hover:bg-red-50 rounded"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
              <button
                onClick={() => setTestimonialsForm([...testimonialsForm, { name: 'Novo Cliente', role: 'Cliente', content: 'Depoimento incrível.', avatar_url: '' }])}
                className="w-full py-3 border-2 border-dashed border-slate-300 rounded-xl text-slate-500 hover:border-primary-500 hover:text-primary-500 flex items-center justify-center font-bold"
              >
                <Plus size={20} className="mr-2" /> Adicionar Depoimento
              </button>
            </div>
          )}

          {/* FAQ FORM */}
          {activeTab === 'faq' && (
            <div className="space-y-4">
              {faqForm.map((item, idx) => (
                <div key={idx} className="border rounded-xl p-4 bg-slate-50 group">
                  <div className="flex justify-between items-start mb-2">
                    <span className="bg-slate-200 text-slate-600 text-xs px-2 py-1 rounded">Q{idx + 1}</span>
                    <button
                      onClick={() => {
                        const newFaq = faqForm.filter((_, i) => i !== idx);
                        setFaqForm(newFaq);
                      }}
                      className="text-red-400 hover:text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={item.question}
                    onChange={e => {
                      const newFaq = [...faqForm];
                      newFaq[idx].question = e.target.value;
                      setFaqForm(newFaq);
                    }}
                    className="w-full mb-2 px-3 py-2 border rounded font-semibold" placeholder="Pergunta"
                  />
                  <textarea
                    value={item.answer}
                    onChange={e => {
                      const newFaq = [...faqForm];
                      newFaq[idx].answer = e.target.value;
                      setFaqForm(newFaq);
                    }}
                    className="w-full px-3 py-2 border rounded text-sm min-h-[80px]" placeholder="Resposta"
                  />
                </div>
              ))}
              <button
                onClick={() => setFaqForm([...faqForm, { question: 'Nova Pergunta?', answer: 'Nova resposta.', display_order: faqForm.length + 1 }])}
                className="w-full py-3 border-2 border-dashed border-slate-300 rounded-xl text-slate-500 hover:border-primary-500 hover:text-primary-500 flex items-center justify-center font-bold"
              >
                <Plus size={20} className="mr-2" /> Adicionar Pergunta
              </button>
            </div>
          )}

          {/* CONTACT FORM */}
          {activeTab === 'contact' && (
            <div className="space-y-6 max-w-2xl">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Título da Seção</label>
                <input
                  type="text"
                  value={contactForm.title}
                  onChange={e => setContactForm({ ...contactForm, title: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Subtítulo (Instrução)</label>
                <textarea
                  value={contactForm.subtitle}
                  onChange={e => setContactForm({ ...contactForm, subtitle: e.target.value })}
                  rows={2}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 outline-none resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">WhatsApp de Contato</label>
                <input
                  type="text"
                  value={contactForm.whatsapp_number || ''}
                  onChange={e => setContactForm({ ...contactForm, whatsapp_number: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 outline-none"
                  placeholder="5511999999999"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Email de Contato</label>
                <input
                  type="text"
                  value={contactForm.email_contact || ''}
                  onChange={e => setContactForm({ ...contactForm, email_contact: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 outline-none"
                  placeholder="contato@empresa.com"
                />
              </div>
            </div>
          )}

          {/* PROJECTS FORM (Existing) */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              {projectsForm.map((p, idx) => (
                <div key={p.id} className="flex gap-4 p-4 border rounded-xl bg-slate-50">
                  <div className="w-24 h-24 bg-slate-200 rounded shrink-0 overflow-hidden relative group">
                    <img src={p.image || 'https://via.placeholder.com/150'} alt="Project" className="w-full h-full object-cover" />
                    <label className="absolute inset-0 bg-black/50 hidden group-hover:flex items-center justify-center cursor-pointer text-white">
                      <Upload size={20} />
                      <input type="file" className="hidden" onChange={async (e) => {
                        if (e.target.files?.[0]) {
                          const url = await handleImageUpload(e.target.files[0]);
                          if (url) {
                            const newProjects = [...projectsForm];
                            newProjects[idx].image = url;
                            setProjectsForm(newProjects);
                          }
                        }
                      }} />
                    </label>
                  </div>
                  <div className="flex-1 space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" value={p.title} onChange={e => { const n = [...projectsForm]; n[idx].title = e.target.value; setProjectsForm(n); }} className="px-3 py-2 border rounded" placeholder="Título" />
                      <input type="text" value={p.category} onChange={e => { const n = [...projectsForm]; n[idx].category = e.target.value; setProjectsForm(n); }} className="px-3 py-2 border rounded" placeholder="Categoria" />
                    </div>
                    <textarea value={p.description} onChange={e => { const n = [...projectsForm]; n[idx].description = e.target.value; setProjectsForm(n); }} className="w-full px-3 py-2 border rounded" rows={2} placeholder="Descrição" />
                  </div>
                </div>
              ))}
              <button
                onClick={() => setProjectsForm([...projectsForm, { id: 0, title: 'Novo Projeto', category: 'App', description: 'Descrição...', image: 'https://via.placeholder.com/600x400' }])}
                className="w-full py-3 border-2 border-dashed border-slate-300 rounded-xl text-slate-500 hover:border-primary-500 hover:text-primary-500 flex items-center justify-center font-bold"
              >
                <Plus size={20} className="mr-2" /> Adicionar Projeto
              </button>
            </div>
          )}

          {/* SETTINGS FORM */}
          {activeTab === 'settings' && (
            <div className="space-y-6 max-w-2xl">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Nome do Site</label>
                <input
                  type="text"
                  value={settingsForm.site_name}
                  onChange={e => setSettingsForm({ ...settingsForm, site_name: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Logo do Site</label>
                <div className="flex items-center space-x-6 p-6 border rounded-xl bg-slate-50">
                  <div className="w-24 h-24 bg-white rounded-lg border border-slate-200 flex items-center justify-center overflow-hidden">
                    {settingsForm.logo_url ? (
                      <img src={settingsForm.logo_url} alt="Logo" className="w-full h-full object-contain p-2" />
                    ) : (
                      <span className="text-slate-400 text-xs">Sem Logo</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-slate-500 mb-3">Recomendado: PNG Transparente. A logo aparecerá no cabeçalho e rodapé.</p>
                    <label className="cursor-pointer inline-flex items-center px-4 py-2 bg-white border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50">
                      <Upload size={18} className="mr-2" />
                      {uploadingImage ? 'Enviando...' : 'Fazer Upload da Logo'}
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        disabled={uploadingImage}
                        onChange={async (e) => {
                          if (e.target.files?.[0]) {
                            const url = await handleImageUpload(e.target.files[0]);
                            if (url) setSettingsForm({ ...settingsForm, logo_url: url });
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
};