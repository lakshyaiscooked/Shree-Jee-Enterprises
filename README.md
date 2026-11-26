# Shree Jee Enterprises — Product Catalogue & Enquiry Website

A responsive product catalogue website for **Shree Jee Enterprises**. Visitors can browse and search the product range, review product details, assemble an enquiry list, and open a prepared enquiry in WhatsApp or email.

The application is a client-side React site. Product information is bundled with the frontend; the current project does not include a server, database, online checkout, or payment processing.

## Contents

- [Project overview](#project-overview)
- [Features](#features)
- [Technology](#technology)
- [How the enquiry flow works](#how-the-enquiry-flow-works)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Catalogue and image maintenance](#catalogue-and-image-maintenance)
- [Contact details](#contact-details)
- [Privacy and data handling](#privacy-and-data-handling)
- [License](#license)

## Project overview

This project presents Shree Jee Enterprises’ product range in a searchable catalogue and gives prospective customers a simple way to prepare product enquiries. Product records are maintained in TypeScript and include a product identifier, name, category, subcategory, product type, description, and image information.

The current catalogue contains **98 products**, identified from `EA-001` through `EA-098`. The source workbook is included in the project folder as a reference; the running website reads its catalogue from `src/data/products.ts`, not directly from the workbook.

## Features

### Pages and navigation

- **Home:** Introduction to the business and entry points to browse products or learn more.
- **Catalogue:** Search, filter, sort, and browse product cards.
- **About:** Business information and catalogue context.
- **Contact & enquiries:** A form that prepares a WhatsApp enquiry, plus direct contact options.
- Shared navigation and footer across the site, with product detail and enquiry cart panels.

### Product discovery

- Search by product ID, name, description, product category, subcategory, or product type.
- Narrow results by product sector, category, and subcategory.
- Show only catalogue entries with product photos.
- Sort by product ID or product name, in ascending or descending order.
- Open a product detail view from the catalogue.
- Reset active filters and see how many products match.

### Enquiry list

- Add products to an enquiry cart and adjust quantities.
- Remove individual products or clear the list.
- Add an optional note to the enquiry.
- Keep the cart and note in the browser’s `localStorage` so they remain available after a page refresh in the same browser.
- Generate a prefilled WhatsApp message or email containing selected product names, IDs, quantities, categories, and the optional note.

The website prepares the message and opens WhatsApp or the visitor’s email application. The visitor reviews and sends it themselves; the site does not send messages automatically.

### Responsive presentation

The layout adapts to desktop and mobile screens. Catalogue filters collapse behind a mobile control on smaller screens, and the enquiry cart is presented as a slide-over panel.

## Technology

- [React](https://react.dev/) 18
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) 6
- [Tailwind CSS](https://tailwindcss.com/) 3
- [Lucide React](https://lucide.dev/) icons
- npm for dependency management

## How the enquiry flow works

1. A visitor searches or filters the local product catalogue.
2. They open product details and add desired items to the enquiry cart.
3. They can change item quantities and add a note or requirements.
4. The application builds an encoded message with product details.
5. The visitor chooses WhatsApp or email, reviews the draft in the external application, and sends it when ready.

There are no product prices, stock checks, customer accounts, or payment steps in the current website. Availability and pricing are requested from the business through the enquiry.

## Project structure

```text
.
├── public/
│   └── images/
│       ├── products/             # Locally stored catalogue images
│       ├── placeholder.svg       # Image used where a product photo is unavailable
│       └── sje_logo.png          # Business logo and site icon
├── src/
│   ├── components/               # Navigation, footer, product cards, and modals
│   ├── context/                  # Shared enquiry cart state and persistence
│   ├── data/
│   │   └── products.ts           # Catalogue records and category groupings
│   ├── pages/                    # Home, catalogue, about, and contact views
│   ├── types/                    # Product, cart, filter, and page types
│   ├── utils/                    # WhatsApp/email enquiry URL helpers
│   ├── App.tsx                   # Application page composition
│   ├── index.css                 # Global styles and Tailwind entry point
│   └── main.tsx                  # React application entry point
├── IMAGE_SOURCES.md              # Product image provenance notes
├── index.html                    # HTML shell and page metadata
├── package.json                  # Scripts and dependencies
├── package-lock.json             # Locked npm dependency versions
├── tailwind.config.js            # Tailwind theme configuration
├── tsconfig.json                 # TypeScript configuration
└── vite.config.ts                # Vite configuration
```

## Getting started

### Prerequisites

Install the following before running the project:

- **Node.js 18 or newer** (an active LTS release is recommended)
- **npm**, which is included with Node.js

Check the installed versions:

```bash
node --version
npm --version
```

### Install dependencies

From the project root, run:

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Vite prints the local address in the terminal. By default, it is usually `http://localhost:5173/`. Open that address in a browser.

### Create and preview a production build

Build the site and run the TypeScript check:

```bash
npm run build
```

The generated static site is written to `dist/`. To serve that build locally for a final review:

```bash
npm run preview
```

Vite prints the preview address when the command starts.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Run TypeScript checking and create the production build in `dist/`. |
| `npm run preview` | Serve the production build locally for review. |

## Catalogue and image maintenance

### Updating product information

The website imports product records from [`src/data/products.ts`](src/data/products.ts). To update an item, edit its record there and keep its ID unique. Product IDs are used in search and in the enquiry message, so existing IDs should remain stable when possible.

Each product record uses these fields:

| Field | Purpose |
| --- | --- |
| `id` | Catalogue identifier, such as `EA-001`. |
| `name` | Product name shown in the catalogue. |
| `mainCategory` | Primary category used by category filters. |
| `subcategory` | Secondary category used by subcategory filters. |
| `productType` | Product type, also searchable. |
| `description` | Product details shown in the interface and available to search. |
| `image` | Public URL path for the image, usually under `/images/products/`. |
| `imageSource` | Source or provenance reference for the image. |
| `isPlaceholder` | Whether the record uses the placeholder image. |
| `imageNote` | Optional note about image matching or use. |

When adding a product, also check the category lists and groupings in `src/data/products.ts` so the new category appears in the filters as intended.

### Updating product images

1. Add the image under `public/images/products/` using a descriptive, URL-friendly filename.
2. Set the product’s `image` field to the matching public path, for example `/images/products/example-product.jpg`.
3. Update `imageSource` and add or revise the corresponding provenance note in [`IMAGE_SOURCES.md`](IMAGE_SOURCES.md).
4. Use `/images/placeholder.svg` and set `isPlaceholder` when a suitable product image is not available.

Product images are served from the local `public/` folder; the catalogue does not need to fetch them from their original websites at runtime. Confirm that images may be used in the intended context before publishing them.

### Workbook reference

`Elegance_Asia_Master_Catalog_FINAL (1).xlsx` is a reference file in the project folder. The application does not load or convert this workbook at runtime. Make website catalogue changes in `src/data/products.ts` and keep the workbook in sync separately if the workbook is still used as the business source of truth.

## Contact details

The website currently displays these business contact details:

- **Business:** Shree Jee Enterprises
- **WhatsApp:** [+91 7982194034](https://wa.me/917982194034)
- **Email:** [info@shree-jee.com](mailto:info@shree-jee.com)
- **Address:** FCA-48, Garg Colony, Ballabgarh, Faridabad, Haryana, 121004

These values are defined in `src/utils/whatsapp.ts`. Update them there if the published contact information changes.

## Privacy and data handling

- The product catalogue is bundled as frontend data; there is no database or server API in this project.
- Enquiry cart contents and the optional note are stored in the current browser’s `localStorage` under application-specific keys.
- The website does not transmit enquiry details until the visitor opens the generated WhatsApp or email draft in the selected external application.
- Messages are not sent automatically by the site.
- Do not add passwords, API keys, private customer information, or other secrets to the repository.

## License

No open-source license is currently specified. Unless a license is added to the repository, people viewing the code should not assume that they have permission to reuse, modify, or redistribute it. Confirm ownership and image usage rights before making the repository public.
