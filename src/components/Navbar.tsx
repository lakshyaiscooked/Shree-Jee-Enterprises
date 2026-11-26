import React, { useState } from 'react';
import { PageView } from '../types';
import { useCart } from '../context/CartContext';
import {
  ShoppingCart,
  MessageCircle,
  Menu,
  X,
  Mail,
} from 'lucide-react';
import {
  DISPLAY_PHONE_NUMBER,
  CONTACT_EMAIL,
  buildGeneralWhatsAppUrl,
} from '../utils/whatsapp';

interface NavbarProps {
  currentPage: PageView;
  onNavigate: (page: PageView, filter?: { category?: string; search?: string }) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const { totalItems, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PageView; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'catalogue', label: 'Catalogue' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (page: PageView) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-sje-navy text-white border-b border-white/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2">
          {/* Brand Logo & Name */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 sm:gap-3 text-left min-w-0 py-1 rounded-lg"
          >
            <span className="bg-white rounded-md px-1.5 py-1 flex items-center justify-center shrink-0 border border-sje-border">
              <img
                src="/images/sje_logo.png"
                alt="Shree Jee Enterprises official logo"
                className="h-7 sm:h-8 w-auto object-contain"
              />
            </span>
            <span className="min-w-0">
              <span className="text-sm sm:text-base font-bold tracking-tight text-white truncate block">
                Shree Jee Enterprises
              </span>
              <span className="hidden sm:block text-[11px] font-medium text-slate-300 tracking-wide truncate">
                Product Catalogue
              </span>
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-sje-navy-light text-white border-b-2 border-sje-gold rounded-b-none'
                      : 'text-slate-300 hover:text-white hover:bg-sje-navy-light/60'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Actions: WhatsApp, Enquiry Cart, Mobile Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Desktop WhatsApp Link */}
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-slate-500 text-slate-100 hover:border-sje-gold hover:text-white transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 text-sje-gold" />
              <span>WhatsApp</span>
            </a>

            {/* Enquiry Cart Button */}
            <button
              type="button"
              onClick={openCart}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-sje-gold hover:bg-sje-gold-dark text-white transition-colors min-h-[40px] whitespace-nowrap"
              aria-label={`Open enquiry cart (${totalItems} items)`}
            >
              <ShoppingCart className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Enquiry Cart</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold rounded-full bg-sje-navy text-white">
                {totalItems}
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-200 hover:text-white hover:bg-sje-navy-light transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Collapsible Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-sje-navy px-4 pt-3 pb-4 space-y-3">
          <nav aria-label="Mobile navigation" className="space-y-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-sje-navy-light text-white border-l-4 border-sje-gold'
                      : 'text-slate-200 hover:bg-sje-navy-light/60 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-white/10 space-y-2">
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-sje-gold hover:bg-sje-gold-dark text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enquire on WhatsApp ({DISPLAY_PHONE_NUMBER})</span>
            </a>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium text-slate-200 border border-white/20 hover:bg-sje-navy-light transition-colors"
            >
              <Mail className="w-4 h-4 text-sje-gold" />
              <span>{CONTACT_EMAIL}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
