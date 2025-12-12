
import React, { useState, useEffect } from 'react';
import { Menu, X, Rocket } from 'lucide-react';
import { Button } from './Button';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useContent } from '../context/ContentContext';

export const Header: React.FC = () => {
  const { content } = useContent();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');

    if (location.pathname !== '/') {
      navigate('/');
      // Wait for navigation to complete then scroll
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { label: 'Benefícios', href: '#beneficios' },
    { label: 'Exemplos', href: '#exemplos' },
    { label: 'Preços', href: '#planos' },
    { label: 'Depoimentos', href: '#depoimentos' },
    { label: 'Dúvidas', href: '#faq' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 flex justify-center ${isScrolled ? 'pt-4' : 'pt-6'
          }`}
      >
        <div
          className={`relative transition-all duration-300 w-full max-w-7xl mx-4 sm:mx-6 lg:mx-8 rounded-2xl px-6 py-3 flex justify-between items-center ${isScrolled
            ? 'bg-white/80 backdrop-blur-md shadow-lg border border-white/20'
            : 'bg-transparent'
            }`}
        >
          <Link to="/" className="flex items-center cursor-pointer">
            {content.settings?.logo_url ? (
              <img
                src={content.settings.logo_url}
                alt={content.settings.site_name}
                className="h-12 md:h-16 w-auto object-contain transition-all duration-300"
              />
            ) : (
              <div className="flex items-center">
                <div className={`p-2 rounded-xl text-white mr-2 transition-colors flex items-center justify-center ${isScrolled ? 'bg-indigo-600' : 'bg-indigo-600 shadow-lg shadow-indigo-500/30'}`}>
                  <Rocket size={20} />
                </div>
                <span className="text-xl font-bold tracking-tight text-slate-900">
                  {content.settings?.site_name?.split(' ')[0] || 'MVP'}
                  <span className="text-indigo-600">{content.settings?.site_name?.split(' ').slice(1).join(' ') || 'Express'}</span>
                </span>
              </div>
            )}
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors cursor-pointer"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contato"
              onClick={(e) => handleNavClick(e, '#contato')}
            >
              <Button variant="primary" className="px-5 py-2 text-sm rounded-full shadow-md hover:shadow-lg">Orçamento Grátis</Button>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-700 hover:text-primary-600 p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl md:hidden flex flex-col items-center justify-center space-y-8 p-8 animate-in fade-in slide-in-from-bottom-10 duration-200">
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-6 right-6 text-slate-500 hover:text-slate-900 p-2"
          >
            <X size={32} />
          </button>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-2xl font-bold text-slate-800 hover:text-primary-600"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={(e) => handleNavClick(e, '#contato')}
            className="w-full max-w-xs"
          >
            <Button variant="primary" fullWidth className="rounded-full h-14 text-lg">Orçamento Grátis</Button>
          </a>
        </div>
      )}
    </>
  );
};
