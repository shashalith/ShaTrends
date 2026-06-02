export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  relatedImages: string[];
  category: string;
  description: string;
  rating: number;
  reviews: number;
  sizes: string[];
  colors: string[];
  stock: number;
}
