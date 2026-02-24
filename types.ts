
export interface Phone {
  id: string;
  brand: string;
  model: string;
  price: number;
  stock: number;
}

export interface Sale {
  id: string;
  phoneId: string;
  phoneName: string;
  amount: number;
  customerName: string;
  timestamp: number;
  salesperson: string;
}

export interface Notification {
  id: string;
  message: string;
  timestamp: number;
  isRead: boolean;
}

export type ViewType = 'dashboard' | 'sales' | 'inventory' | 'analysis';
