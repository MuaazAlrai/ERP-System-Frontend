export interface CategoryProduct {
  id: number;
  name: string;
  price: number;
  stock: number;
}

export interface Category {
  id: number;
  name: string;
  products?: CategoryProduct[];
}