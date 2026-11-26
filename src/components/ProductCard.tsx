import React, { useState } from 'react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { Plus, Check, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetails }) => {
  const { items, addToCart } = useCart();
  const [imgError, setImgError] = useState(false);

  const cartItem = items.find((item) => item.product.id === product.id);
  const isInCart = Boolean(cartItem);

  const imageSrc = imgError || !product.image ? '/images/placeholder.svg' : product.image;
  const isShowingPlaceholder = imgError || product.isPlaceholder || !product.image;

  return (
    <article className="h-full bg-white rounded-xl border border-sje-border hover:border-sje-gold shadow-xs transition-colors flex flex-col overflow-hidden">
      {/* Top Image Container */}
      <button
        type="button"
        onClick={() => onViewDetails(product)}
        className="relative w-full aspect-[4/3] bg-white border-b border-sje-border p-4 flex items-center justify-center overflow-hidden text-left"
        aria-label={`View details for ${product.name}`}
      >
        <img
          src={imageSrc}
          alt={
            isShowingPlaceholder
              ? `${product.name} neutral image placeholder`
              : `${product.name} product photo`
          }
          onError={() => setImgError(true)}
          loading="lazy"
          className="w-full h-full object-contain"
        />

        {/* Product ID Pill */}
        <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-sje-navy text-white">
          {product.id}
        </span>

        {/* Placeholder Indicator when no photo */}
        {isShowingPlaceholder && (
          <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded text-[10px] font-medium bg-sje-ivory text-sje-gray border border-sje-border">
            Placeholder
          </span>
        )}
      </button>

      {/* Card Content */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1.5">
          {/* Category & Subcategory */}
          <p className="text-[11px] font-medium text-sje-gray truncate">
            <span className="font-semibold text-sje-gold-dark uppercase tracking-wide">
              {product.mainCategory}
            </span>
            <span> • {product.subcategory}</span>
          </p>

          {/* Product Name */}
          <h3 className="text-base font-bold text-sje-slate leading-snug line-clamp-2 min-h-[2.75rem]">
            <button
              type="button"
              onClick={() => onViewDetails(product)}
              className="text-left hover:text-sje-gold-dark transition-colors"
            >
              {product.name}
            </button>
          </h3>

          {/* Product Description */}
          <p className="text-xs text-sje-gray line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Card Footer Actions */}
        <div className="pt-3 border-t border-sje-border flex items-center justify-between gap-2 mt-auto">
          <button
            type="button"
            onClick={() => onViewDetails(product)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-sje-slate bg-sje-ivory hover:bg-sje-ivory-dark border border-sje-border transition-colors min-h-[36px]"
          >
            <Eye className="w-3.5 h-3.5 text-sje-gray" />
            <span>Details</span>
          </button>

          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors min-h-[36px] ${
              isInCart
                ? 'bg-sje-navy text-white hover:bg-sje-navy-light'
                : 'bg-sje-gold text-white hover:bg-sje-gold-dark'
            }`}
          >
            {isInCart ? (
              <>
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>In Enquiry ({cartItem?.quantity})</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Add to enquiry</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
