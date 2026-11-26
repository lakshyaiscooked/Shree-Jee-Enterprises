import React, { useState } from 'react';
import {
  MessageCircle,
  Mail,
  MapPin,
  ExternalLink,
  CheckCircle2,
  Copy,
} from 'lucide-react';
import {
  WHATSAPP_PHONE_NUMBER,
  DISPLAY_PHONE_NUMBER,
  CONTACT_EMAIL,
  CONTACT_ADDRESS,
  buildGeneralWhatsAppUrl,
} from '../utils/whatsapp';
import { CATEGORIES } from '../data/products';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [selectedCat, setSelectedCat] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const fullEnquiryText = `Hello Shree Jee Enterprises,
My Name: ${name || 'Prospective Customer'}
${company ? `Company / Organization: ${company}\n` : ''}${
    selectedCat ? `Category: ${selectedCat}\n` : ''
  }Requirement:
${message || 'I would like to enquire about catalogue products.'}

Thank you!`;

  const dynamicWhatsAppUrl = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(
    fullEnquiryText
  )}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullEnquiryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="max-w-3xl space-y-2 border-b border-sje-border pb-6">
        <p className="text-xs font-bold text-sje-gold-dark uppercase tracking-wider">
          Shree Jee Enterprises
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-sje-slate tracking-tight">
          Contact &amp; Enquiries
        </h1>
        <p className="text-sm sm:text-base text-sje-gray leading-relaxed">
          Contact Shree Jee Enterprises for product enquiries through WhatsApp or email.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Col: Enquiry Draft Composer */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-xl border border-sje-border p-5 sm:p-6 shadow-xs space-y-5">
            <div>
              <h2 className="text-base font-bold text-sje-slate">
                Prepare a WhatsApp Enquiry
              </h2>
              <p className="text-xs sm:text-sm text-sje-gray mt-1">
                Fill in your details below to open WhatsApp with a prefilled message for review before sending.
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-sje-slate uppercase tracking-wider mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full text-sm p-2.5 rounded-lg border border-sje-border bg-white text-sje-slate"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-semibold text-sje-slate uppercase tracking-wider mb-1.5"
                  >
                    Company / Organization
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Your company (optional)"
                    className="w-full text-sm p-2.5 rounded-lg border border-sje-border bg-white text-sje-slate"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-category"
                  className="block text-xs font-semibold text-sje-slate uppercase tracking-wider mb-1.5"
                >
                  Product Category
                </label>
                <select
                  id="contact-category"
                  value={selectedCat}
                  onChange={(e) => setSelectedCat(e.target.value)}
                  className="w-full text-sm p-2.5 rounded-lg border border-sje-border bg-white text-sje-slate"
                >
                  <option value="">General / Any Category</option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-sje-slate uppercase tracking-wider mb-1.5"
                >
                  Message / Required Quantities
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe the products or quantities you would like to enquire about..."
                  className="w-full text-sm p-2.5 rounded-lg border border-sje-border bg-white text-sje-slate resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={dynamicWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-sje-gold hover:bg-sje-gold-dark text-white transition-colors min-h-[42px]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Continue to WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-sje-ivory hover:bg-sje-ivory-dark border border-sje-border text-sje-slate transition-colors min-h-[42px]"
                >
                  {copied ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-sje-gold-dark" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-sje-gray" />
                      <span>Copy Draft</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Confirmed Contact Points */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-sje-navy text-white rounded-xl p-6 space-y-3">
            <p className="text-xs uppercase tracking-wider text-sje-gold font-bold">
              WhatsApp Enquiries
            </p>
            <p className="text-xl font-bold">{DISPLAY_PHONE_NUMBER}</p>
            <p className="text-xs text-slate-300 leading-relaxed">
              Open WhatsApp to send a direct product enquiry to Shree Jee Enterprises.
            </p>
            <div className="pt-1">
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-sje-gold hover:bg-sje-gold-dark text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Open WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-sje-border p-6 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-sje-slate border-b border-sje-border pb-3">
              Direct Contact Details
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-sje-ivory border border-sje-border text-sje-gold-dark flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-sje-slate">WhatsApp</h3>
                  <a
                    href={buildGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-sje-navy hover:text-sje-gold-dark hover:underline"
                  >
                    {DISPLAY_PHONE_NUMBER}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-sje-ivory border border-sje-border text-sje-gold-dark flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-sje-slate">Email</h3>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-sm font-semibold text-sje-navy hover:text-sje-gold-dark hover:underline break-all"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-sje-ivory border border-sje-border text-sje-gold-dark flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-sje-slate">Address</h3>
                  <p className="text-xs text-sje-gray leading-relaxed mt-0.5">
                    {CONTACT_ADDRESS}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
