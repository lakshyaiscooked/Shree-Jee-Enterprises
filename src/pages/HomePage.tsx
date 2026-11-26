import React from 'react';
import { PageView, Product } from '../types';
import {
  PRODUCTS,
  CATEGORIES,
  SUBCATEGORIES,
  CATEGORY_GROUPS,
} from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { ArrowRight, MessageCircle, Mail } from 'lucide-react';
import {
  DISPLAY_PHONE_NUMBER,
  CONTACT_EMAIL,
  buildGeneralWhatsAppUrl,
} from '../utils/whatsapp';

interface HomePageProps {
  onNavigate: (page: PageView, filter?: { category?: string; search?: string }) => void;
  onViewProductDetails: (product: Product) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onViewProductDetails,
}) => {
  // Balanced multi-category sample selection representing the current catalogue
  const featuredProductIds = [
    'EA-001',
    'EA-004',
    'EA-005',
    'EA-006',
    'EA-009',
    'EA-011',
    'EA-068',
    'EA-073',
  ];
  const featuredProducts = featuredProductIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => p !== undefined);

  const totalSubcategories = SUBCATEGORIES.length;

  return (
    <div className="bg-sje-ivory text-sje-slate pb-14">
      {/* 1. Simple Hero on Warm Ivory */}
      <section className="border-b border-sje-border bg-sje-ivory pt-10 pb-10 sm:pt-14 sm:pb-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-sje-gold-dark">
              SHREE JEE ENTERPRISES
            </p>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-sje-slate leading-tight">
              Product catalogue and enquiries
            </h1>

            <p className="text-sm sm:text-base text-sje-gray leading-relaxed max-w-2xl">
              Browse products across home appliances, healthcare supplies, electronics, celebration items, and packaging materials, then send product enquiries through WhatsApp or email.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('catalogue')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-sje-gold hover:bg-sje-gold-dark text-white transition-colors min-h-[44px]"
              >
                <span>Browse Products</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold border border-sje-navy text-sje-navy hover:bg-sje-navy hover:text-white transition-colors min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4 text-sje-gold" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* 2. Compact Catalogue Summary */}
          <div className="mt-10 pt-6 border-t border-sje-border grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-0 sm:divide-x sm:divide-sje-border">
            <div className="sm:pr-6">
              <p className="text-xl sm:text-2xl font-bold text-sje-slate">
                {PRODUCTS.length} products
              </p>
              <p className="text-xs text-sje-gray mt-0.5">Complete catalogue</p>
            </div>
            <div className="sm:px-6">
              <p className="text-xl sm:text-2xl font-bold text-sje-slate">
                {CATEGORIES.length} categories
              </p>
              <p className="text-xs text-sje-gray mt-0.5">Product classifications</p>
            </div>
            <div className="sm:px-6">
              <p className="text-xl sm:text-2xl font-bold text-sje-slate">
                {totalSubcategories} subcategories
              </p>
              <p className="text-xs text-sje-gray mt-0.5">Specific product lines</p>
            </div>
            <div className="sm:pl-6">
              <p className="text-xl sm:text-2xl font-bold text-sje-slate">
                WhatsApp &amp; Email
              </p>
              <p className="text-xs text-sje-gray mt-0.5">Direct enquiry channels</p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 pt-12">
        {/* 3. Browse by Category */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-sje-border pb-4">
            <div>
              <h2 className="text-2xl font-bold text-sje-slate tracking-tight">
                Browse by category
              </h2>
              <p className="text-sm text-sje-gray mt-1">
                Explore the catalogue grouped by product sector.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CATEGORY_GROUPS.slice(1).map((group) => (
              <div
                key={group.name}
                className="bg-white p-5 rounded-xl border border-sje-border shadow-xs flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-sje-slate">
                      {group.name}
                    </h3>
                    <span className="text-xs font-medium px-2 py-0.5 rounded bg-sje-ivory text-sje-gray border border-sje-border shrink-0">
                      {group.categories.length}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.categories.map((cat) => (
                      <span
                        key={cat}
                        className="text-[11px] px-2 py-0.5 rounded bg-sje-ivory text-sje-gray font-medium"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-sje-border">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('catalogue', { category: group.categories[0] })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sje-gold-dark hover:text-sje-navy transition-colors"
                  >
                    <span>View products</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Featured Products */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-sje-border pb-4">
            <div>
              <h2 className="text-2xl font-bold text-sje-slate tracking-tight">
                Featured products
              </h2>
              <p className="text-sm text-sje-gray mt-1">
                A sample of products from across the catalogue.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('catalogue')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sje-gold-dark hover:text-sje-navy transition-colors shrink-0"
            >
              <span>View full catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={onViewProductDetails}
              />
            ))}
          </div>
        </section>

        {/* 5. How Enquiries Work */}
        <section className="space-y-6">
          <div className="border-b border-sje-border pb-4">
            <h2 className="text-2xl font-bold text-sje-slate tracking-tight">
              How enquiries work
            </h2>
            <p className="text-sm text-sje-gray mt-1">
              Three steps to prepare and send your product enquiry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-white p-5 rounded-xl border border-sje-border shadow-xs space-y-2.5">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-sje-navy text-white text-sm font-bold">
                1
              </span>
              <h3 className="text-base font-bold text-sje-slate">
                Browse and search products
              </h3>
              <p className="text-xs sm:text-sm text-sje-gray leading-relaxed">
                Search by Product ID, name, or category to review available items and descriptions.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-sje-border shadow-xs space-y-2.5">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-sje-gold text-white text-sm font-bold">
                2
              </span>
              <h3 className="text-base font-bold text-sje-slate">
                Add to the enquiry cart
              </h3>
              <p className="text-xs sm:text-sm text-sje-gray leading-relaxed">
                Select products, adjust quantities, and add an optional note with your requirements.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-sje-border shadow-xs space-y-2.5">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-sje-navy text-white text-sm font-bold">
                3
              </span>
              <h3 className="text-base font-bold text-sje-slate">
                Review and send in WhatsApp or email
              </h3>
              <p className="text-xs sm:text-sm text-sje-gray leading-relaxed">
                Open WhatsApp or your email app with a prefilled list so you can review and send the enquiry yourself.
              </p>
            </div>
          </div>
        </section>

        {/* 6. Simple Contact Callout */}
        <section className="bg-sje-navy text-white rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="text-xl font-bold text-white">
              Need assistance with an enquiry?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Reach Shree Jee Enterprises directly via WhatsApp at {DISPLAY_PHONE_NUMBER} or email at {CONTACT_EMAIL}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-sje-gold hover:bg-sje-gold-dark text-white transition-colors min-h-[42px]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp: {DISPLAY_PHONE_NUMBER}</span>
            </a>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border border-white/25 text-white hover:bg-sje-navy-light transition-colors min-h-[42px]"
            >
              <Mail className="w-4 h-4 text-sje-gold" />
              <span>{CONTACT_EMAIL}</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
