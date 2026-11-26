# Shree Jee Enterprises — Product Catalogue & Enquiry Showcase

A responsive product catalogue and enquiry platform for **Shree Jee Enterprises**.

Built with **React**, **Vite**, **TypeScript**, and **Tailwind CSS**.

---

## 📌 Overview & Features

- **98-Product Catalogue**: Contains all 98 products imported from the master catalog Excel workbook (`Elegance_Asia_Master_Catalog_FINAL (1).xlsx`), preserving Product IDs (`EA-001` through `EA-098`), product names, categories (32 categories), subcategories (54 subcategories), product types, and full descriptions.
- **Multi-Category Coverage**: Represents the full catalogue spanning home appliances, healthcare essentials, personal electronics, celebratory effects, and packaging products.
- **Enquiry Cart & LocalStorage Persistence**:
  1. Browse and search the 98-product catalogue.
  2. Filter by category group, main category, and subcategory.
  3. Adjust unit quantities and add products to the Enquiry Cart (persisted in browser `localStorage`).
  4. Include an optional customer note or delivery instructions.
  5. Generate a prefilled WhatsApp message targeting Shree Jee Enterprises at `+91 7982194034` (international format: `917982194034`). An email enquiry option (`info@shree-jee.com`) is also provided.
- **Mobile-Friendly Layout**: Optimized layout preventing collision at small smartphone widths, touch-accessible buttons, clean navigation drawer, and slide-over enquiry cart.
- **Local Asset Hosting & Neutral Placeholders**:
  - Product photos sourced from Elegance Asia (`https://www.eleganceasias.com/`) and open-license repositories are stored locally inside `public/images/products/` without external hotlinks, alongside the official logo at `public/images/sje_logo.png`.
  - Products without a clearly matching reusable photo use a neutral SVG graphic (`/images/placeholder.svg`).
  - Complete image source provenance is documented in `IMAGE_SOURCES.md`.
- **Clean Catalogue Focus**: Focused solely on Shree Jee Enterprises products without external printing services.

---

## 📞 Confirmed Business & Contact Details

- **Business Name**: Shree Jee Enterprises
- **Address**: FCA-48, Garg Colony, Ballabgarh, Faridabad, Haryana, 121004
- **Email**: [info@shree-jee.com](mailto:info@shree-jee.com)
- **WhatsApp**: +91 7982194034 (WhatsApp URL format: `https://wa.me/917982194034`)

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: Version 18.x or newer
- **npm**: Version 9.x or newer

### Installation

Install project dependencies:

```bash
npm install
```

### Development Server

Start the local development server:

```bash
npm run dev
```

Open your browser at `http://localhost:5173/`.

### Production Build & Type Checking

To run TypeScript type checks and build the static production distribution:

```bash
npm run build
```

Production output will be generated in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

---

## 🔄 Updating Catalogue Data

Product data is stored in [`src/data/products.ts`](file:///c:/Users/Lakshaya%20Sisodia/OneDrive/Desktop/SJE%20DOCS/src/data/products.ts).

To regenerate the data file and image source documentation directly from the Excel workbook:

```bash
python build_products_ts.py
```

---

## 📁 Key Project Files

- `src/data/products.ts` — The 98-product catalogue dataset.
- `src/types/index.ts` — TypeScript types for Products, CartItems, and Filters.
- `src/context/CartContext.tsx` — LocalStorage-backed enquiry cart management.
- `src/utils/whatsapp.ts` — Contact constants, URL encoding, and WhatsApp/Email message generators.
- `src/components/` — UI components (Navbar, Footer, ProductCard, ProductDetailModal, CartModal).
- `src/pages/` — Page views (HomePage, CataloguePage, AboutPage, ContactPage).
- `public/images/products/` — Locally saved product reference images.
- `public/images/placeholder.svg` — Neutral SVG graphic placeholder.
- `IMAGE_SOURCES.md` — Provenance log for all product images.
- `README.md` — Project documentation and setup guide.
