import React, { useState } from 'react';
import { PageView, Product } from './types';
import { CartProvider, useCart } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CataloguePage } from './pages/CataloguePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartModal } from './components/CartModal';
import { CheckCircle2, X } from 'lucide-react';

const MainContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [catalogueFilters, setCatalogueFilters] = useState<{
    category?: string;
    search?: string;
  }>({});
  const [activeProductModal, setActiveProductModal] = useState<Product | null>(null);

  const { toastMessage, clearToast } = useCart();

  const handleNavigate = (page: PageView, filters?: { category?: string; search?: string }) => {
    if (filters) {
      setCatalogueFilters(filters);
    } else if (page !== 'catalogue') {
      setCatalogueFilters({});
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="min-h-screen flex flex-col bg-sje-ivory text-sje-slate font-sans">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 left-4 sm:left-auto z-50"
        >
          <div className="bg-sje-navy text-white px-4 py-3 rounded-lg shadow-lg flex items-center justify-between gap-3 border border-sje-gold/40 max-w-md ml-auto">
            <div className="flex items-center gap-2.5 min-w-0">
              <CheckCircle2 className="w-4 h-4 text-sje-gold shrink-0" />
              <span className="text-xs font-medium truncate">{toastMessage}</span>
            </div>
            <button
              type="button"
              onClick={clearToast}
              aria-label="Dismiss notification"
              className="text-slate-300 hover:text-white transition-colors shrink-0 p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Top Navigation */}
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      {/* Page Body */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onViewProductDetails={(p) => setActiveProductModal(p)}
          />
        )}
        {currentPage === 'catalogue' && (
          <CataloguePage
            key={catalogueFilters.category || catalogueFilters.search || 'default'}
            initialCategory={catalogueFilters.category}
            initialSearch={catalogueFilters.search}
            onViewProductDetails={(p) => setActiveProductModal(p)}
          />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'contact' && <ContactPage />}
      </main>

      {/* Global Product Detail Modal */}
      <ProductDetailModal
        product={activeProductModal}
        onClose={() => setActiveProductModal(null)}
      />

      {/* Slide-over Enquiry Cart */}
      <CartModal onBrowseProducts={() => handleNavigate('catalogue')} />

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <CartProvider>
      <MainContent />
    </CartProvider>
  );
};

export default App;
