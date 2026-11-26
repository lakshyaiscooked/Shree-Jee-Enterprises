export interface Product {
  id: string;
  name: string;
  mainCategory: string;
  subcategory: string;
  productType: string;
  description: string;
  image: string;
  imageSource: string;
  isPlaceholder: boolean;
  imageNote?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type PageView = 'home' | 'catalogue' | 'about' | 'contact';

export interface FilterState {
  search: string;
  categoryGroup: string;
  category: string;
  subcategory: string;
  sortBy: 'id-asc' | 'id-desc' | 'name-asc' | 'name-desc';
}
