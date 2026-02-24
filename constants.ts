
import { Phone, Sale } from './types';

export const INITIAL_PHONES: Phone[] = [
  { id: '1', brand: 'Apple', model: 'iPhone 15 Pro', price: 999, stock: 12 },
  { id: '2', brand: 'Samsung', model: 'Galaxy S24 Ultra', price: 1199, stock: 8 },
  { id: '3', brand: 'Google', model: 'Pixel 8 Pro', price: 899, stock: 15 },
  { id: '4', brand: 'Xiaomi', model: '14 Ultra', price: 1099, stock: 5 },
  { id: '5', brand: 'OnePlus', model: '12', price: 799, stock: 10 },
];

export const INITIAL_SALES: Sale[] = [
  { 
    id: 's1', 
    phoneId: '1', 
    phoneName: 'iPhone 15 Pro', 
    amount: 999, 
    customerName: 'John Doe', 
    timestamp: Date.now() - 86400000, 
    salesperson: 'Alex' 
  },
  { 
    id: 's2', 
    phoneId: '3', 
    phoneName: 'Pixel 8 Pro', 
    amount: 899, 
    customerName: 'Jane Smith', 
    timestamp: Date.now() - 43200000, 
    salesperson: 'Alex' 
  },
];
