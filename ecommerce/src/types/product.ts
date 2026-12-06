export interface ProductVariant {
  id: string;
  label: string;
  color?: string;
  size?: string;
  inStock: boolean;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  brand: string;
  category: string;
  rating: number;
  stock: number;
  images: string[];
  variants: ProductVariant[];
}
