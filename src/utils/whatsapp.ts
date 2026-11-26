import { CartItem } from '../types';

export const WHATSAPP_PHONE_NUMBER = '917982194034';
export const DISPLAY_PHONE_NUMBER = '+91 7982194034';
export const CONTACT_EMAIL = 'info@shree-jee.com';
export const CONTACT_ADDRESS = 'FCA-48, Garg Colony, Ballabgarh, Faridabad, Haryana, 121004';

/**
 * Builds a formatted WhatsApp enquiry message and returns the full wa.me URL
 * Format: https://wa.me/917982194034?text=<encoded_text>
 * Returns empty string if items array is empty.
 */
export function buildWhatsAppEnquiryUrl(items: CartItem[], customerNote?: string): string {
  if (!items || items.length === 0) {
    return '';
  }

  const lines: string[] = [];
  lines.push('Hello Shree Jee Enterprises,');
  lines.push('I would like to enquire about pricing and availability for the following items from your catalogue:');
  lines.push('');

  items.forEach((item, index) => {
    lines.push(
      `${index + 1}. [${item.product.id}] ${item.product.name} - Qty: ${item.quantity} (Category: ${item.product.mainCategory})`
    );
  });

  if (customerNote && customerNote.trim().length > 0) {
    lines.push('');
    lines.push('Additional Note / Requirements:');
    lines.push(`"${customerNote.trim()}"`);
  }

  lines.push('');
  lines.push('Please provide pricing and availability details. Thank you!');

  const fullMessage = lines.join('\n');
  return `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(fullMessage)}`;
}

/**
 * Direct general enquiry URL
 */
export function buildGeneralWhatsAppUrl(subject?: string): string {
  const text = subject
    ? `Hello Shree Jee Enterprises, I would like to enquire regarding: ${subject}`
    : 'Hello Shree Jee Enterprises, I would like to enquire about your product catalogue.';
  return `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(text)}`;
}

/**
 * Email enquiry URL
 */
export function buildEmailEnquiryUrl(items: CartItem[], customerNote?: string): string {
  const subject = 'Product Catalogue Enquiry - Shree Jee Enterprises';
  if (!items || items.length === 0) {
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
  }

  const lines: string[] = [];
  lines.push('Hello Shree Jee Enterprises,');
  lines.push('I would like to enquire about pricing and availability for the following items from your catalogue:');
  lines.push('');

  items.forEach((item, index) => {
    lines.push(
      `${index + 1}. [${item.product.id}] ${item.product.name} - Qty: ${item.quantity} (Category: ${item.product.mainCategory})`
    );
  });

  if (customerNote && customerNote.trim().length > 0) {
    lines.push('');
    lines.push('Additional Note / Requirements:');
    lines.push(customerNote.trim());
  }

  lines.push('');
  lines.push('Please provide pricing and availability details.');

  const body = lines.join('\n');
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
