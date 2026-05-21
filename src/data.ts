import { Benefit, Product, Testimonial } from './types';

// Use the exact generated image file paths for ultimate precision
export const HERO_BACKGROUND = '/assets/images/hero_workspace_1779305313379.png';
export const ABOUT_COCONUT_IMAGE = '/assets/images/about_coconut_1779305443930.png';

export const BENEFITS: Benefit[] = [
  {
    id: 'skin',
    title: 'For Skin',
    iconType: 'skin',
    points: [
      'Deeply moisturizing and soothing',
      'Supports youthful-looking skin',
      'Reduces dryness and flakiness'
    ]
  },
  {
    id: 'hair',
    title: 'For Hair',
    iconType: 'hair',
    points: [
      'Helps reduce hair fall',
      'Promotes strong, healthy growth',
      'Adds natural shine'
    ]
  },
  {
    id: 'cooking',
    title: 'For Cooking',
    iconType: 'cooking',
    points: [
      'Enhances flavor',
      'Supports heart health',
      'Boosts immunity'
    ]
  },
  {
    id: 'wellness',
    title: 'Overall Wellness',
    iconType: 'wellness',
    points: [
      'Rich in antioxidants',
      'Supports healthy digestion',
      'Versatile, everyday staple'
    ]
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'virgin-coconut-oil',
    name: 'Virgin Coconut Oil',
    category: 'Cold-Pressed',
    volume: '250ml',
    price: 14.99,
    image: '/assets/images/product_virgin_1779305343834.png',
    description: 'Our raw, cold-pressed Virgin Coconut Oil is extracted from fresh coconut milk. Ideal for nourishing delicate skin, deeply conditioning hair strands, or bringing light natural fragrance to raw treats.'
  },
  {
    id: 'organic-coconut-oil',
    name: 'Organic Coconut Oil',
    category: 'USDA Organic',
    volume: '500ml',
    price: 18.99,
    image: '/assets/images/product_organic_1779305373825.png',
    description: '100% Certified USDA Organic Coconut Oil. Smooth texture with high smoke point, ideal as a direct kitchen staple for keto diets, sautéing veggies, or baking high-quality organic goods.'
  },
  {
    id: 'cold-pressed-coconut-oil',
    name: 'Cold-Pressed Coconut Oil',
    category: 'Premium',
    volume: '1L',
    price: 24.99,
    image: '/assets/images/product_coldpressed_1779305404577.png',
    description: 'Our family-sized Premium 1L Cold-Pressed Coconut Oil offers rich nutrients with zero chemical additives. Serves perfectly for intensive hair masks, whole-body skincare, and bulk kitchen applications.'
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'testimonial-1',
    author: 'Alisha',
    rating: 5,
    content: 'My skin has never felt better. Light, pure, and amazing scent!',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150'
  },
  {
    id: 'testimonial-2',
    author: 'Marcus',
    rating: 5,
    content: 'Perfect for sautéing. Clean taste and great for my diet.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150'
  }
];
