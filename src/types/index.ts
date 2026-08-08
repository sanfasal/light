// Product type definition
export interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  subImage?: string[];
  images?: string[];
  description?: string;
  category: string;
}

// Theme types
export type Theme = "light" | "dark";

export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

// Component prop types
export interface ProductCardProps {
  product: Product;
}

export interface ProductListProps {
  products: Product[];
}

export interface ProductDetailProps {
  products: Product[];
}
