export interface Product {
  id: string;
  barcode: string;
  name: string;
  category: 'book' | 'clothing';
  price: number;
  cost: number;
  stock: number;
  description?: string;
  image?: string;
  author?: string;
  isbn?: string;
  publisher?: string;
  pages?: number;
  genre?: string;
  size?: string;
  color?: string;
  brand?: string;
  material?: string;
  gender?: 'men' | 'women' | 'unisex' | 'kids';
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  subtotal: number;
}

export interface Customer {
  id: string;
  name: string;
  email?: string;
  phone: string;
  address?: string;
  loyaltyPoints: number;
  totalSpent: number;
  lastPurchase?: string;
  createdAt: string;
}

export interface Sale {
  id: string;
  billNumber: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  paymentMethod: 'cash' | 'card' | 'mobile_payment';
  paymentStatus: 'paid' | 'pending' | 'refunded';
  customerId?: string;
  customerName: string;
  customerEmail?: string;
  customerPhone: string;
  cashierId: string;
  cashierName: string;
  notes?: string;
  createdAt: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'manager' | 'cashier';
  permissions: string[];
  store?: string;
  createdAt: string;
}