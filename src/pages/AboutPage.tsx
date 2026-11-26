import React from 'react';
import { PageView } from '../types';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { ArrowRight, MapPin, Mail, MessageCircle } from 'lucide-react';
import {
  DISPLAY_PHONE_NUMBER,
  CONTACT_EMAIL,
  CONTACT_ADDRESS,
  buildGeneralWhatsAppUrl,
} from '../utils/whatsapp';

interface AboutPageProps {
  onNavigate: (page: PageView) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="max-w-3xl space-y-2 border-b border-sje-border pb-6">
        <p className="text-xs font-bold text-sje-gold-dark uppercase tracking-wider">
          Shree Jee Enterprises
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-sje-slate tracking-tight">
          About Us
        </h1>
        <p className="text-sm sm:text-base text-sje-gray leading-relaxed">
          Shree Jee Enterprises presents a multi-category product catalogue and handles product enquiries through WhatsApp and email.
        </p>
      </div>

      {/* Main Content & Contact Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-5 text-sm text-sje-slate leading-relaxed">
          <div className="bg-white p-6 rounded-xl border border-sje-border shadow-xs space-y-3">
            <h2 className="text-base font-bold text-sje-slate">
              Product Catalogue Overview
            </h2>
            <p className="text-sje-gray">
              The catalogue lists {PRODUCTS.length} products across {CATEGORIES.length} categories, including home and kitchen appliances, healthcare supplies and equipment, personal electronics, celebration items, flags, handmade bags, and packaging materials such as cartons, boxes, paper bags, labels, tapes, and tags.
            </p>
            <p className="text-sje-gray">
              Visitors can browse product descriptions, select items and quantities in the enquiry cart, and open a prefilled enquiry message for Shree Jee Enterprises.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('catalogue')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-sje-gold hover:bg-sje-gold-dark text-white transition-colors"
              >
                <span>Browse Products</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Confirmed Contact Info */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-xl border border-sje-border p-6 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-sje-slate border-b border-sje-border pb-3">
              Business Contact Details
            </h2>

            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MessageCircle className="w-4 h-4 text-sje-gold-dark mt-1 shrink-0" />
                <div>
                  <span className="font-semibold text-sje-slate block text-xs">
                    WhatsApp
                  </span>
                  <a
                    href={buildGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sje-navy font-semibold hover:text-sje-gold-dark hover:underline"
                  >
                    {DISPLAY_PHONE_NUMBER}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-sje-gold-dark mt-1 shrink-0" />
                <div>
                  <span className="font-semibold text-sje-slate block text-xs">
                    Email
                  </span>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-sje-navy font-semibold hover:text-sje-gold-dark hover:underline break-all"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-sje-gold-dark mt-1 shrink-0" />
                <div>
                  <span className="font-semibold text-sje-slate block text-xs">
                    Address
                  </span>
                  <p className="text-sje-gray text-xs leading-relaxed mt-0.5">
                    {CONTACT_ADDRESS}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
