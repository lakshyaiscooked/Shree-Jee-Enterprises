import React, { useState, useMemo } from 'react';
import { Product, FilterState } from '../types';
import {
  PRODUCTS,
  CATEGORIES,
  SUBCATEGORIES,
  CATEGORY_GROUPS,
  SUBCATEGORIES_BY_CATEGORY,
} from '../data/products';
import { ProductCard } from '../components/ProductCard';
import {
  Search,
  SlidersHorizontal,
  X,
  PackageOpen,
  RotateCcw,
} from 'lucide-react';

interface CataloguePageProps {
  initialCategory?: string;
  initialSearch?: string;
  onViewProductDetails: (product: Product) => void;
}

export const CataloguePage: React.FC<CataloguePageProps> = ({
  initialCategory,
  initialSearch,
  onViewProductDetails,
}) => {
  const [search, setSearch] = useState(initialSearch || '');
  const [selectedGroup, setSelectedGroup] = useState<string>('All Categories');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || '');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('');
  const [sortBy, setSortBy] = useState<FilterState['sortBy']>('id-asc');
  const [photosOnly, setPhotosOnly] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Available subcategories for the selected category
  const availableSubcategories = useMemo(() => {
    if (selectedCategory && SUBCATEGORIES_BY_CATEGORY[selectedCategory]) {
      return SUBCATEGORIES_BY_CATEGORY[selectedCategory];
    }
    return SUBCATEGORIES;
  }, [selectedCategory]);

  // Categories belonging to selected group
  const groupCategories = useMemo(() => {
    const grp = CATEGORY_GROUPS.find((g) => g.name === selectedGroup);
    return grp ? grp.categories : CATEGORIES;
  }, [selectedGroup]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (
        selectedGroup !== 'All Categories' &&
        !groupCategories.includes(product.mainCategory)
      ) {
        return false;
      }

      if (selectedCategory && product.mainCategory !== selectedCategory) {
        return false;
      }

      if (selectedSubcategory && product.subcategory !== selectedSubcategory) {
        return false;
      }

      if (photosOnly && product.isPlaceholder) {
        return false;
      }

      if (search.trim()) {
        const query = search.toLowerCase().trim();
        const matchesId = product.id.toLowerCase().includes(query);
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesDesc = product.description.toLowerCase().includes(query);
        const matchesCat = product.mainCategory.toLowerCase().includes(query);
        const matchesSub = product.subcategory.toLowerCase().includes(query);
        const matchesType = product.productType.toLowerCase().includes(query);

        if (
          !matchesId &&
          !matchesName &&
          !matchesDesc &&
          !matchesCat &&
          !matchesSub &&
          !matchesType
        ) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'id-asc') {
        return a.id.localeCompare(b.id, undefined, { numeric: true });
      }
      if (sortBy === 'id-desc') {
        return b.id.localeCompare(a.id, undefined, { numeric: true });
      }
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      if (sortBy === 'name-desc') return b.name.localeCompare(a.name);
      return 0;
    });
  }, [
    selectedGroup,
    groupCategories,
    selectedCategory,
    selectedSubcategory,
    photosOnly,
    search,
    sortBy,
  ]);

  const handleClearFilters = () => {
    setSearch('');
    setSelectedGroup('All Categories');
    setSelectedCategory('');
    setSelectedSubcategory('');
    setPhotosOnly(false);
    setSortBy('id-asc');
  };

  const activeFilterCount = [
    selectedGroup !== 'All Categories',
    Boolean(selectedCategory),
    Boolean(selectedSubcategory),
    photosOnly,
    sortBy !== 'id-asc',
  ].filter(Boolean).length;

  const hasActiveFilters = Boolean(search.trim() || activeFilterCount > 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Page Header */}
      <div className="space-y-1.5 border-b border-sje-border pb-5">
        <p className="text-xs font-bold text-sje-gold-dark uppercase tracking-wider">
          Shree Jee Enterprises
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-sje-slate tracking-tight">
          Product Catalogue
        </h1>
        <p className="text-sm text-sje-gray max-w-2xl">
          Search, filter, and select items across {PRODUCTS.length} catalogue products to add to your enquiry cart.
        </p>
      </div>

      {/* Search + Mobile Filters Toggle + Desktop Toolbar */}
      <div className="space-y-3">
        {/* Top Row: Search Input + Mobile Filters Button + Desktop Sort */}
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <label htmlFor="catalogue-search" className="sr-only">
              Search catalogue products
            </label>
            <Search className="w-4 h-4 text-sje-gray absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="catalogue-search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Product ID (e.g. EA-001), name, or keyword..."
              className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-sje-border bg-white text-sm text-sje-slate placeholder:text-sje-gray shadow-xs"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sje-gray hover:text-sje-slate p-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            {/* Mobile Collapsible Filter Toggle */}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              aria-expanded={mobileFiltersOpen}
              className="md:hidden inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-sje-border bg-white text-sm font-semibold text-sje-slate hover:bg-sje-ivory-dark transition-colors min-h-[42px]"
            >
              <SlidersHorizontal className="w-4 h-4 text-sje-gold-dark" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-sje-navy text-white text-xs font-bold">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Sort Select (Always accessible on desktop, also inside mobile panel or inline) */}
            <div className="flex-1 md:w-64 md:flex-initial">
              <label htmlFor="catalogue-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="catalogue-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as FilterState['sortBy'])}
                className="w-full px-3 py-2.5 rounded-lg border border-sje-border bg-white text-xs sm:text-sm font-medium text-sje-slate cursor-pointer shadow-xs min-h-[42px]"
              >
                <option value="id-asc">Sort: ID (EA-001 → EA-098)</option>
                <option value="id-desc">Sort: ID (EA-098 → EA-001)</option>
                <option value="name-asc">Sort: Name (A to Z)</option>
                <option value="name-desc">Sort: Name (Z to A)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Collapsible on mobile, always visible toolbar on md+ desktop */}
        <div
          className={`${
            mobileFiltersOpen ? 'block' : 'hidden'
          } md:block bg-white p-4 rounded-xl border border-sje-border shadow-xs space-y-4`}
        >
          {/* Category Group Tabs */}
          <div className="space-y-1.5">
            <span className="block text-[11px] font-semibold text-sje-gray uppercase tracking-wider">
              Product Sector
            </span>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORY_GROUPS.map((group) => {
                const isSelected = selectedGroup === group.name;
                return (
                  <button
                    key={group.name}
                    type="button"
                    onClick={() => {
                      setSelectedGroup(group.name);
                      setSelectedCategory('');
                      setSelectedSubcategory('');
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'bg-sje-navy text-white'
                        : 'bg-sje-ivory border border-sje-border text-sje-slate hover:bg-sje-ivory-dark'
                    }`}
                  >
                    {group.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category, Subcategory, Photo toggle & Reset */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-sje-border items-end">
            <div>
              <label
                htmlFor="filter-category"
                className="block text-[11px] font-semibold text-sje-gray uppercase tracking-wider mb-1"
              >
                Category ({groupCategories.length})
              </label>
              <select
                id="filter-category"
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setSelectedSubcategory('');
                }}
                className="w-full text-xs p-2.5 rounded-lg border border-sje-border bg-white text-sje-slate font-medium cursor-pointer"
              >
                <option value="">All Categories</option>
                {groupCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-subcategory"
                className="block text-[11px] font-semibold text-sje-gray uppercase tracking-wider mb-1"
              >
                Subcategory ({availableSubcategories.length})
              </label>
              <select
                id="filter-subcategory"
                value={selectedSubcategory}
                onChange={(e) => setSelectedSubcategory(e.target.value)}
                className="w-full text-xs p-2.5 rounded-lg border border-sje-border bg-white text-sje-slate font-medium cursor-pointer"
              >
                <option value="">All Subcategories</option>
                {availableSubcategories.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>

            <div className="pb-1.5">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-sje-slate cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={photosOnly}
                  onChange={(e) => setPhotosOnly(e.target.checked)}
                  className="rounded border-sje-border text-sje-gold w-4 h-4 cursor-pointer accent-[#B8892D]"
                />
                <span>Items with product photos only</span>
              </label>
            </div>

            <div className="flex justify-start lg:justify-end">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-sje-navy bg-sje-ivory hover:bg-sje-ivory-dark border border-sje-border transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset filters</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Results Count Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-sje-gray border-b border-sje-border pb-3">
        <p>
          Showing{' '}
          <strong className="text-sje-slate font-bold">{filteredProducts.length}</strong>{' '}
          of <strong className="text-sje-slate font-bold">{PRODUCTS.length}</strong>{' '}
          products
        </p>
        {search.trim() && (
          <p>
            Search: &ldquo;<span className="text-sje-slate font-semibold">{search}</span>&rdquo;
          </p>
        )}
      </div>

      {/* Products Grid or Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center space-y-4 bg-white rounded-xl border border-sje-border p-8">
          <div className="w-14 h-14 rounded-full bg-sje-ivory flex items-center justify-center mx-auto text-sje-gold border border-sje-border">
            <PackageOpen className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-sje-slate">
              No matching products found
            </h2>
            <p className="text-xs sm:text-sm text-sje-gray max-w-sm mx-auto leading-relaxed">
              No products matched your current search or filters. Try clearing filters or searching with different keywords.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClearFilters}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-sje-gold hover:bg-sje-gold-dark text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset filters</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={onViewProductDetails}
            />
          ))}
        </div>
      )}
    </div>
  );
};
