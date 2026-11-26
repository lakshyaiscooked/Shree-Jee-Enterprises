import React from 'react';
import { PageView } from '../types';
import { MessageCircle, Mail, MapPin } from 'lucide-react';
import {
  DISPLAY_PHONE_NUMBER,
  CONTACT_EMAIL,
  CONTACT_ADDRESS,
  buildGeneralWhatsAppUrl,
} from '../utils/whatsapp';

interface FooterProps {
  onNavigate: (page: PageView, filter?: { category?: string; search?: string }) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (page: PageView) => {
    onNavigate(page);
  };

  return (
    <footer className="bg-sje-navy text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand Logo & Description */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-start gap-4">
              <div className="bg-sje-ivory rounded-lg p-2.5 shrink-0 border border-sje-border">
                <img
                  src="/images/sje_logo.png"
                  alt="Shree Jee Enterprises official logo featuring a golden winged lion above three bars"
                  className="h-20 sm:h-24 w-auto object-contain"
                />
              </div>
              <div className="space-y-1.5 pt-1">
                <h2 className="text-base font-bold text-white tracking-tight">
                  Shree Jee Enterprises
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Multi-category product catalogue presenting home appliances, healthcare supplies, electronics, celebration items, and packaging materials for direct enquiries via WhatsApp and email.
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold text-sje-gold uppercase tracking-wider mb-3">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('home')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('catalogue')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Product Catalogue
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('about')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('contact')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Confirmed Contact Details */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold text-sje-gold uppercase tracking-wider mb-3">
              Contact Details
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-sje-gold mt-0.5 shrink-0" />
                <div>
                  <span className="text-xs text-slate-400 block">WhatsApp</span>
                  <a
                    href={buildGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-sje-gold font-medium transition-colors"
                  >
                    {DISPLAY_PHONE_NUMBER}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-sje-gold mt-0.5 shrink-0" />
                <div>
                  <span className="text-xs text-slate-400 block">Email</span>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-white hover:text-sje-gold font-medium transition-colors break-all"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sje-gold mt-0.5 shrink-0" />
                <div>
                  <span className="text-xs text-slate-400 block">Address</span>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    {CONTACT_ADDRESS}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Enquiry Notice */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
          <p>© {new Date().getFullYear()} Shree Jee Enterprises.</p>
          <p className="text-center sm:text-right">
            Product catalogue and enquiry website. Enquiries are submitted via WhatsApp or email.
          </p>
        </div>
      </div>
    </footer>
  );
};
