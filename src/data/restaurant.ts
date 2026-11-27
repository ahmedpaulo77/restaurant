import { asset } from '../utils/asset';

export type DishCategory =
  | 'Signatures'
  | 'Mains'
  | 'Pizza & Pasta'
  | 'Light Bites'
  | 'Desserts'
  | 'Drinks';

export interface Dish {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  category: DishCategory;
  image: string;
  tag?: string;
  ingredients: string[];
  allergens: string[];
}

export const restaurant = {
  name: 'Savor',
  tagline: 'Good food. Great moments.',
  phone: '+20 100 000 0000',
  email: 'hello@savor.example',
  address: '12 Nile Corniche, Cairo',
  hours: 'Daily · 12:00 PM — 12:00 AM',
  instagram: 'https://www.instagram.com/',
  facebook: 'https://www.facebook.com/',
  deliveryFee: 35,
};

export const categories: DishCategory[] = [
  'Signatures',
  'Mains',
  'Pizza & Pasta',
  'Light Bites',
  'Desserts',
  'Drinks',
];

export const dishes: Dish[] = [
  {
    id: 'savor-burger',
    name: 'Savor Burger',
    description: 'Smash beef, aged cheddar, caramelized onion, house sauce.',
    longDescription:
      'Our signature double smash burger, cooked to order and finished with aged cheddar, slow-caramelized onions, crisp lettuce, and our secret Savor sauce.',
    price: 285,
    category: 'Signatures',
    image: asset('images/burger.jpg'),
    tag: 'Bestseller',
    ingredients: ['Beef patty', 'Brioche bun', 'Cheddar', 'Caramelized onion', 'House sauce'],
    allergens: ['Gluten', 'Dairy', 'Egg'],
  },
  {
    id: 'truffle-pasta',
    name: 'Truffle Tagliatelle',
    description: 'Silky tagliatelle, wild mushrooms, parmesan, truffle cream.',
    longDescription:
      'Fresh tagliatelle tossed in a rich truffle cream with sautéed wild mushrooms, shaved parmesan, and a touch of herbs.',
    price: 320,
    category: 'Pizza & Pasta',
    image: asset('images/pasta.jpg'),
    tag: 'Chef’s pick',
    ingredients: ['Tagliatelle', 'Wild mushrooms', 'Truffle cream', 'Parmesan', 'Herbs'],
    allergens: ['Gluten', 'Dairy'],
  },
  {
    id: 'margherita',
    name: 'Wood-Fired Margherita',
    description: 'San Marzano tomato, fior di latte, fresh basil, olive oil.',
    longDescription:
      'A classic Neapolitan pizza with a 48-hour fermented dough, San Marzano tomatoes, fior di latte, and fresh basil from our kitchen garden.',
    price: 245,
    category: 'Pizza & Pasta',
    image: asset('images/pizza.jpg'),
    ingredients: ['Pizza dough', 'San Marzano tomato', 'Mozzarella', 'Basil', 'Olive oil'],
    allergens: ['Gluten', 'Dairy'],
  },
  {
    id: 'grilled-salmon',
    name: 'Citrus Grilled Salmon',
    description: 'Atlantic salmon, lemon butter, seasonal greens, herb oil.',
    longDescription:
      'Perfectly grilled Atlantic salmon served with buttery lemon potatoes, seasonal greens, and our bright house herb oil.',
    price: 390,
    category: 'Mains',
    image: asset('images/salmon.jpg'),
    tag: 'High protein',
    ingredients: ['Atlantic salmon', 'Potatoes', 'Seasonal greens', 'Lemon', 'Herb oil'],
    allergens: ['Fish', 'Dairy'],
  },
  {
    id: 'garden-bowl',
    name: 'Garden Bowl',
    description: 'Avocado, quinoa, roasted vegetables, greens, lemon dressing.',
    longDescription:
      'A nourishing bowl of fluffy quinoa, roasted seasonal vegetables, creamy avocado, mixed greens, and our zesty lemon dressing.',
    price: 230,
    category: 'Light Bites',
    image: asset('images/salad.jpg'),
    tag: 'Plant based',
    ingredients: ['Quinoa', 'Avocado', 'Seasonal vegetables', 'Mixed greens', 'Lemon dressing'],
    allergens: ['None'],
  },
  {
    id: 'chocolate-fondant',
    name: 'Dark Chocolate Fondant',
    description: 'Warm chocolate cake, vanilla bean ice cream, berry compote.',
    longDescription:
      'A warm dark chocolate fondant with a molten center, vanilla bean ice cream, and a bright house-made berry compote.',
    price: 165,
    category: 'Desserts',
    image: asset('images/dessert.jpg'),
    tag: 'Must try',
    ingredients: ['Dark chocolate', 'Butter', 'Eggs', 'Vanilla ice cream', 'Berry compote'],
    allergens: ['Gluten', 'Dairy', 'Egg'],
  },
  {
    id: 'herb-steak',
    name: 'Herb-Grilled Steak',
    description: 'Grass-fed sirloin, herb butter, roasted potatoes, jus.',
    longDescription:
      'A generous cut of grass-fed sirloin, grilled to your preference and served with herb butter, roasted potatoes, and red wine jus.',
    price: 520,
    category: 'Mains',
    image: asset('images/steak.jpg'),
    ingredients: ['Sirloin steak', 'Herb butter', 'Potatoes', 'Red wine jus'],
    allergens: ['Dairy'],
  },
  {
    id: 'citrus-spritz',
    name: 'Citrus Spritz',
    description: 'Blood orange, sparkling water, rosemary, fresh citrus.',
    longDescription:
      'A refreshing non-alcoholic spritz with blood orange, sparkling water, a hint of rosemary, and fresh citrus.',
    price: 120,
    category: 'Drinks',
    image: asset('images/drink.jpg'),
    tag: 'Zero alcohol',
    ingredients: ['Blood orange', 'Sparkling water', 'Rosemary', 'Fresh citrus'],
    allergens: ['None'],
  },
];

export const getDish = (id: string | undefined) => dishes.find((dish) => dish.id === id);

export const formatPrice = (price: number) => `${price.toLocaleString('en-EG')} EGP`;
