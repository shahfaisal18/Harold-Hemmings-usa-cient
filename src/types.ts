export interface Product {
  id: string;
  name: string;
  image: string;
  description: string;
  category: string;
  volume: string;
  price: number;
}

export interface Testimonial {
  id: string;
  author: string;
  rating: number;
  content: string;
  avatar: string;
}

export interface Benefit {
  id: string;
  title: string;
  iconType: 'skin' | 'hair' | 'cooking' | 'wellness';
  points: string[];
}
