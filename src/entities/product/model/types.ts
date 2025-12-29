export interface Review {
    rating: number;
    comment: string;
    date: string;
    reviewerName: string;
  }
  
  export interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    thumbnail: string;
    images: string[];
    rating: number;
    stock: number;
    category: string;
    reviews?: Review[];
    isPublished?: boolean; // ПУНКТ: Статус публикации
  }
  
  export interface ProductResponse {
    products: Product[];
    total: number;
    skip: number;
    limit: number;
  }