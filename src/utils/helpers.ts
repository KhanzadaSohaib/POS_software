import { format } from 'date-fns';
import { Product, Sale } from '../types';

export const formatCurrency = (amount: number): string => {
  return `$${amount.toFixed(2)}`;
};

export const formatDate = (date: string | Date): string => {
  return format(new Date(date), 'dd/MM/yyyy HH:mm');
};

export const generateBillNumber = (): string => {
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `INV-${year}${month}${day}-${random}`;
};

export const calculateTotals = (items: { price: number; quantity: number }[]) => {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  return { subtotal, tax };
};

export const getStockStatus = (stock: number): { color: string; label: string } => {
  if (stock === 0) return { color: 'error', label: 'Out of Stock' };
  if (stock < 10) return { color: 'warning', label: 'Low Stock' };
  return { color: 'success', label: 'In Stock' };
};

export const filterProducts = (products: Product[], search: string, category: string): Product[] => {
  return products.filter(product => {
    const matchesSearch = search === '' || 
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.barcode.toLowerCase().includes(search.toLowerCase()) ||
      product.author?.toLowerCase().includes(search.toLowerCase());
    
    const matchesCategory = category === 'all' || product.category === category;
    
    return matchesSearch && matchesCategory;
  });
};

export const groupSalesByDate = (sales: Sale[]): { date: string; total: number }[] => {
  const grouped = sales.reduce((acc, sale) => {
    const date = format(new Date(sale.createdAt), 'yyyy-MM-dd');
    if (!acc[date]) {
      acc[date] = 0;
    }
    acc[date] += sale.total;
    return acc;
  }, {} as Record<string, number>);

  return Object.entries(grouped).map(([date, total]) => ({ date, total }));
};