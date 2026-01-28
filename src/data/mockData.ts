export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'breakfast' | 'meals' | 'snacks' | 'beverages';
  isVeg: boolean;
  rating: number;
  isPopular?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'preparing' | 'ready' | 'delivered';
  date: string;
}

export const menuItems: MenuItem[] = [
  // Breakfast
  {
    id: '1',
    name: 'Masala Dosa',
    description: 'Crispy rice crepe filled with spiced potato masala, served with sambar and coconut chutney',
    price: 120,
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400&h=300&fit=crop',
    category: 'breakfast',
    isVeg: true,
    rating: 4.8,
    isPopular: true,
  },
  {
    id: '2',
    name: 'Idli Sambar',
    description: 'Soft steamed rice cakes served with aromatic sambar and variety of chutneys',
    price: 80,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&h=300&fit=crop',
    category: 'breakfast',
    isVeg: true,
    rating: 4.6,
  },
  {
    id: '3',
    name: 'Medu Vada',
    description: 'Crispy lentil fritters served with sambar and coconut chutney',
    price: 70,
    image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&h=300&fit=crop',
    category: 'breakfast',
    isVeg: true,
    rating: 4.5,
  },
  {
    id: '4',
    name: 'Pongal',
    description: 'Comforting rice and lentil porridge tempered with ghee, pepper and cumin',
    price: 90,
    image: 'https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=400&h=300&fit=crop',
    category: 'breakfast',
    isVeg: true,
    rating: 4.4,
  },
  {
    id: '5',
    name: 'Rava Upma',
    description: 'Savory semolina porridge with vegetables and aromatic spices',
    price: 75,
    image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=400&h=300&fit=crop',
    category: 'breakfast',
    isVeg: true,
    rating: 4.3,
  },
  // Meals
  {
    id: '6',
    name: 'South Indian Thali',
    description: 'Complete meal with rice, sambar, rasam, kootu, poriyal, papad, pickle and dessert',
    price: 250,
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop',
    category: 'meals',
    isVeg: true,
    rating: 4.9,
    isPopular: true,
  },
  {
    id: '7',
    name: 'Chettinad Chicken',
    description: 'Fiery chicken curry with freshly ground spices from the Chettinad region',
    price: 320,
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&h=300&fit=crop',
    category: 'meals',
    isVeg: false,
    rating: 4.7,
    isPopular: true,
  },
  {
    id: '8',
    name: 'Malabar Fish Curry',
    description: 'Tangy and spicy fish curry cooked in coconut milk with curry leaves',
    price: 280,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=400&h=300&fit=crop',
    category: 'meals',
    isVeg: false,
    rating: 4.6,
  },
  {
    id: '9',
    name: 'Bisi Bele Bath',
    description: 'Karnataka specialty - spiced rice with lentils and vegetables',
    price: 180,
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&h=300&fit=crop',
    category: 'meals',
    isVeg: true,
    rating: 4.5,
  },
  {
    id: '10',
    name: 'Kerala Prawn Curry',
    description: 'Succulent prawns in a rich coconut and tamarind gravy',
    price: 350,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop',
    category: 'meals',
    isVeg: false,
    rating: 4.8,
  },
  // Snacks
  {
    id: '11',
    name: 'Mysore Bonda',
    description: 'Crispy fried dumplings made with urad dal, served with chutney',
    price: 60,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop',
    category: 'snacks',
    isVeg: true,
    rating: 4.4,
  },
  {
    id: '12',
    name: 'Banana Bajji',
    description: 'Ripe banana fritters coated in spiced gram flour batter',
    price: 50,
    image: 'https://images.unsplash.com/photo-1606923829579-0cb981a83e2e?w=400&h=300&fit=crop',
    category: 'snacks',
    isVeg: true,
    rating: 4.3,
  },
  {
    id: '13',
    name: 'Murukku',
    description: 'Crunchy spiral-shaped rice flour snack with cumin',
    price: 40,
    image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=400&h=300&fit=crop',
    category: 'snacks',
    isVeg: true,
    rating: 4.2,
  },
  {
    id: '14',
    name: 'Paniyaram',
    description: 'Savory rice and lentil dumplings cooked in special pan',
    price: 80,
    image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&h=300&fit=crop',
    category: 'snacks',
    isVeg: true,
    rating: 4.5,
  },
  // Beverages
  {
    id: '15',
    name: 'Filter Coffee',
    description: 'Strong South Indian coffee brewed in traditional filter, served with frothy milk',
    price: 40,
    image: 'https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=400&h=300&fit=crop',
    category: 'beverages',
    isVeg: true,
    rating: 4.9,
    isPopular: true,
  },
  {
    id: '16',
    name: 'Masala Chai',
    description: 'Spiced tea brewed with ginger, cardamom, and fresh milk',
    price: 35,
    image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&h=300&fit=crop',
    category: 'beverages',
    isVeg: true,
    rating: 4.6,
  },
  {
    id: '17',
    name: 'Buttermilk',
    description: 'Refreshing spiced yogurt drink with curry leaves and ginger',
    price: 30,
    image: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=400&h=300&fit=crop',
    category: 'beverages',
    isVeg: true,
    rating: 4.4,
  },
  {
    id: '18',
    name: 'Rose Milk',
    description: 'Sweet and fragrant rose-flavored cold milk',
    price: 45,
    image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?w=400&h=300&fit=crop',
    category: 'beverages',
    isVeg: true,
    rating: 4.3,
  },
];

export const dummyOrders: Order[] = [
  {
    id: 'ORD-2024-001',
    items: [
      { ...menuItems[0], quantity: 2 },
      { ...menuItems[14], quantity: 2 },
    ],
    total: 320,
    status: 'delivered',
    date: '2024-01-20',
  },
  {
    id: 'ORD-2024-002',
    items: [
      { ...menuItems[5], quantity: 1 },
      { ...menuItems[6], quantity: 1 },
    ],
    total: 570,
    status: 'ready',
    date: '2024-01-22',
  },
  {
    id: 'ORD-2024-003',
    items: [
      { ...menuItems[1], quantity: 3 },
      { ...menuItems[2], quantity: 2 },
    ],
    total: 380,
    status: 'preparing',
    date: '2024-01-23',
  },
];

export const categories = [
  { id: 'breakfast', name: 'Breakfast', icon: '🌅' },
  { id: 'meals', name: 'Meals', icon: '🍛' },
  { id: 'snacks', name: 'Snacks', icon: '🍿' },
  { id: 'beverages', name: 'Beverages', icon: '☕' },
];

export const features = [
  { icon: '🍃', title: 'Fresh Ingredients', description: 'Sourced daily from local farms' },
  { icon: '👨‍🍳', title: 'Expert Chefs', description: 'Traditional recipes, modern techniques' },
  { icon: '🚀', title: 'Fast Delivery', description: 'Hot food at your doorstep in 30 mins' },
  { icon: '⭐', title: '4.9 Rating', description: 'Loved by 50,000+ customers' },
];
