export const CURRENCY = {
  symbol: 'Rs',
  code: 'PKR',
  name: 'Pakistani Rupee',
  exchangeRate: 280, // 1 USD = 280 PKR (adjust as needed)
};

export const formatCurrency = (amount: number): string => {
  return `Rs ${amount.toFixed(2)}`;
};

export const CATEGORIES = [
  { value: 'all', label: 'All Products' },
  { value: 'book', label: 'Books' },
  { value: 'clothing', label: 'Clothing' },
];

export const PAYMENT_METHODS = [
  { value: 'cash', label: 'Cash' },
  { value: 'card', label: 'Card' },
  { value: 'mobile_payment', label: 'JazzCash / Easypaisa' },
];

export const PRODUCT_GENRES = [
  'Fiction',
  'Non-Fiction',
  'Science Fiction',
  'Mystery',
  'Romance',
  'Biography',
  'History',
  'Children',
  'Education',
  'Urdu Literature',
];

export const CLOTHING_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'];
export const CLOTHING_COLORS = ['Black', 'White', 'Red', 'Blue', 'Green', 'Yellow', 'Purple', 'Gray'];
export const CLOTHING_BRANDS = ['Nike', 'Adidas', 'Puma', 'Levis', 'Zara', 'H&M', 'Gap', 'Outfitters', 'Khaadi'];

export const USER_ROLES = [
  { value: 'admin', label: 'Administrator' },
  { value: 'manager', label: 'Manager' },
  { value: 'cashier', label: 'Cashier' },
];