import React, { useState, useEffect, useRef } from 'react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import {
  X,
  Plus,
  Minus,
  ShoppingCart,
  MessageCircle,
  Check,
} from 'lucide-react';
import { buildWhatsAppEnquiryUrl } from '../utils/whatsapp';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
}) => {
  const { items, addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [imgError, setImgError] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setQuantity(1);
    setImgError(false);
    if (product) {
      closeButtonRef.current?.focus();
    }
  }, [product]);

  // Handle Escape key
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const cartItem = items.find((item) => item.product.id === product.id);
  const isInCart = Boolean(cartItem);

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleDirectWhatsApp = () => {
    const singleItemCart = [{ product, quantity }];
    const url = buildWhatsAppEnquiryUrl(
      singleItemCart,
      `Enquiry regarding ${product.name} (${product.id})`
    );
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const imageSrc = imgError || !product.image ? '/images/placeholder.svg' : product.image;
  const isShowingPlaceholder = imgError || product.isPlaceholder || !product.image;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-sje-navy/60 flex items-center justify-center p-3 sm:p-4"
    >
      {/* Backdrop click area */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      {/* Modal Dialog Card */}
      <div className="relative bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden border border-sje-border z-10">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 border-b border-sje-border bg-sje-ivory">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-sje-navy text-white shrink-0">
              {product.id}
            </span>
            <span className="text-xs text-sje-gray font-medium truncate">
              Product Details
            </span>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-sje-slate hover:bg-sje-ivory-dark transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
            aria-label="Close product details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Scroll Area */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {/* 1. Product Image & ID/Name */}
            <div className="space-y-2.5">
              <div className="aspect-square bg-white rounded-xl overflow-hidden border border-sje-border flex items-center justify-center p-4">
                <img
                  src={imageSrc}
                  alt={
                    isShowingPlaceholder
                      ? `${product.name} neutral image placeholder`
                      : `${product.name} product photo`
                  }
                  onError={() => setImgError(true)}
                  className="w-full h-full object-contain"
                />
              </div>

              <p className="text-xs text-sje-gray text-center">
                {isShowingPlaceholder
                  ? 'Neutral image placeholder'
                  : 'Product reference image'}
              </p>
            </div>

            {/* 2. Product Info, Category, Description, Enquiry Controls */}
            <div className="space-y-4">
              <div>
                <h2
                  id="product-modal-title"
                  className="text-xl font-bold text-sje-slate tracking-tight"
                >
                  {product.name}
                </h2>
              </div>

              {/* Classification Metadata */}
              <dl className="grid grid-cols-1 gap-1.5 text-xs bg-sje-ivory p-3.5 rounded-lg border border-sje-border">
                <div className="flex justify-between gap-2">
                  <dt className="text-sje-gray font-medium">Category</dt>
                  <dd className="text-sje-slate font-semibold text-right">{product.mainCategory}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-sje-gray font-medium">Subcategory</dt>
                  <dd className="text-sje-slate font-semibold text-right">{product.subcategory}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-sje-gray font-medium">Type</dt>
                  <dd className="text-sje-slate font-semibold text-right">{product.productType}</dd>
                </div>
              </dl>

              {/* Description */}
              <div className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-sje-gray">
                  Description
                </h3>
                <p className="text-sm text-sje-slate leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Quantity Selector */}
              <div className="pt-2 border-t border-sje-border space-y-2">
                <label
                  htmlFor="modal-quantity-input"
                  className="block text-xs font-semibold text-sje-slate uppercase tracking-wider"
                >
                  Enquiry Quantity
                </label>
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center border border-sje-border rounded-lg overflow-hidden bg-white">
                    <button
                      type="button"
                      onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                      className="px-3.5 py-2.5 text-sje-slate hover:bg-sje-ivory transition-colors min-h-[40px]"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      id="modal-quantity-input"
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))
                      }
                      className="w-16 py-2 text-center text-sm font-bold text-sje-slate border-x border-sje-border focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setQuantity((prev) => prev + 1)}
                      className="px-3.5 py-2.5 text-sje-slate hover:bg-sje-ivory transition-colors min-h-[40px]"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-xs text-sje-gray">Units</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 border-t border-sje-border bg-sje-ivory flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-sje-slate">
            {isInCart ? (
              <span className="font-semibold flex items-center gap-1.5 text-sje-navy">
                <Check className="w-4 h-4 text-sje-gold" />
                <span>Currently in enquiry cart ({cartItem?.quantity} units)</span>
              </span>
            ) : (
              <span className="text-sje-gray">
                Add to your cart or open WhatsApp to review an enquiry.
              </span>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleAddToCart}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-sje-gold hover:bg-sje-gold-dark text-white transition-colors min-h-[42px]"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>{isInCart ? 'Add More to Enquiry' : 'Add to enquiry'}</span>
            </button>

            <button
              type="button"
              onClick={handleDirectWhatsApp}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-sje-navy hover:bg-sje-navy-light text-white transition-colors min-h-[42px]"
            >
              <MessageCircle className="w-4 h-4 text-sje-gold" />
              <span>Continue to WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
