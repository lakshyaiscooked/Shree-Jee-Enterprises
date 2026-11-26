import React, { useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext';
import {
  X,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  ShoppingBag,
  ExternalLink,
  RotateCcw,
  Mail,
} from 'lucide-react';
import {
  DISPLAY_PHONE_NUMBER,
  CONTACT_EMAIL,
  buildWhatsAppEnquiryUrl,
  buildEmailEnquiryUrl,
} from '../utils/whatsapp';

interface CartModalProps {
  onBrowseProducts?: () => void;
}

export const CartModal: React.FC<CartModalProps> = ({ onBrowseProducts }) => {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    customerNote,
    setCustomerNote,
    totalItems,
  } = useCart();

  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isCartOpen) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeCart();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const isEmpty = items.length === 0;
  const whatsappUrl = buildWhatsAppEnquiryUrl(items, customerNote);
  const emailUrl = buildEmailEnquiryUrl(items, customerNote);

  const handleWhatsAppClick = () => {
    if (isEmpty || !whatsappUrl) return;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleEmailClick = () => {
    if (isEmpty || !emailUrl) return;
    window.location.href = emailUrl;
  };

  const handleBrowse = () => {
    closeCart();
    if (onBrowseProducts) {
      onBrowseProducts();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-modal-title"
      className="fixed inset-0 z-50 overflow-hidden bg-sje-navy/60 flex justify-end"
    >
      {/* Backdrop */}
      <div className="fixed inset-0" onClick={closeCart} aria-hidden="true" />

      {/* Slide-over panel */}
      <div className="relative w-full max-w-lg bg-white h-full shadow-2xl flex flex-col z-10 border-l border-sje-border">
        {/* Header */}
        <div className="px-4 sm:px-5 py-4 border-b border-sje-border bg-sje-navy text-white flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-sje-gold text-white flex items-center justify-center shrink-0">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 id="cart-modal-title" className="text-base font-bold text-white truncate">
                Enquiry Cart
              </h2>
              <p className="text-xs text-slate-300">
                {totalItems} total {totalItems === 1 ? 'unit' : 'units'} across {items.length}{' '}
                {items.length === 1 ? 'product' : 'products'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {!isEmpty && (
              <button
                type="button"
                onClick={clearCart}
                className="text-xs text-slate-200 hover:text-white px-2.5 py-1.5 rounded-lg hover:bg-sje-navy-light transition-colors inline-flex items-center gap-1 font-medium"
                title="Clear all items from enquiry cart"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            )}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeCart}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-sje-navy-light transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
              aria-label="Close enquiry cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Cart Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5 bg-sje-ivory">
          {isEmpty ? (
            <div className="py-14 px-5 text-center space-y-4 bg-white rounded-xl border border-sje-border">
              <div className="w-14 h-14 rounded-full bg-sje-ivory flex items-center justify-center mx-auto text-sje-gold border border-sje-border">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-sje-slate">
                  Your enquiry cart is empty
                </h3>
                <p className="text-xs sm:text-sm text-sje-gray max-w-xs mx-auto leading-relaxed">
                  Add products and quantities from the catalogue to prepare a WhatsApp or email enquiry.
                </p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleBrowse}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-semibold bg-sje-gold hover:bg-sje-gold-dark text-white transition-colors"
                >
                  Browse products
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Items List */}
              <div className="bg-white rounded-xl border border-sje-border divide-y divide-sje-border">
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    className="p-3.5 flex items-center justify-between gap-3"
                  >
                    {/* Thumbnail & Product Info */}
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="w-14 h-14 rounded-lg bg-white border border-sje-border overflow-hidden shrink-0 flex items-center justify-center p-1">
                        <img
                          src={item.product.image || '/images/placeholder.svg'}
                          alt={item.product.name}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = '/images/placeholder.svg';
                          }}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-sje-navy text-white inline-block">
                          {item.product.id}
                        </span>
                        <h4 className="text-xs sm:text-sm font-bold text-sje-slate truncate mt-1">
                          {item.product.name}
                        </h4>
                        <p className="text-[11px] text-sje-gray truncate">
                          {item.product.mainCategory}
                        </p>
                      </div>
                    </div>

                    {/* Quantity Control & Remove */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <div className="flex items-center border border-sje-border rounded-lg overflow-hidden bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="px-2.5 py-1.5 text-sje-slate hover:bg-sje-ivory transition-colors min-h-[36px]"
                          aria-label={`Decrease quantity for ${item.product.name}`}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-bold text-sje-slate">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="px-2.5 py-1.5 text-sje-slate hover:bg-sje-ivory transition-colors min-h-[36px]"
                          aria-label={`Increase quantity for ${item.product.name}`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id)}
                        className="p-2 text-sje-gray hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center"
                        aria-label={`Remove ${item.product.name} from enquiry cart`}
                        title="Remove product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Optional Customer Note */}
              <div className="bg-white rounded-xl border border-sje-border p-4 space-y-2">
                <label
                  htmlFor="cart-customer-note"
                  className="block text-xs font-bold uppercase tracking-wider text-sje-slate"
                >
                  Optional Note / Enquiry Details
                </label>
                <textarea
                  id="cart-customer-note"
                  value={customerNote}
                  onChange={(e) => setCustomerNote(e.target.value)}
                  placeholder="Add delivery city, packaging requirements, or questions..."
                  rows={3}
                  className="w-full text-xs sm:text-sm p-3 border border-sje-border rounded-lg bg-white text-sje-slate placeholder:text-sje-gray resize-none"
                />
                <p className="text-[11px] text-sje-gray">
                  Included in your prefilled WhatsApp or email message.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 border-t border-sje-border bg-white space-y-2.5">
          <button
            type="button"
            onClick={handleWhatsAppClick}
            disabled={isEmpty}
            className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold transition-colors min-h-[44px] ${
              isEmpty
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-sje-gold hover:bg-sje-gold-dark text-white'
            }`}
          >
            <MessageCircle className="w-4 h-4" />
            <span>Continue to WhatsApp</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </button>

          {!isEmpty && (
            <button
              type="button"
              onClick={handleEmailClick}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-white border border-sje-border text-sje-slate hover:bg-sje-ivory transition-colors min-h-[40px]"
            >
              <Mail className="w-3.5 h-3.5 text-sje-gold-dark" />
              <span>Open Email Enquiry ({CONTACT_EMAIL})</span>
            </button>
          )}

          <p className="text-center text-[11px] text-sje-gray leading-snug">
            Opens WhatsApp ({DISPLAY_PHONE_NUMBER}) so you can review and send your enquiry.
          </p>
        </div>
      </div>
    </div>
  );
};
