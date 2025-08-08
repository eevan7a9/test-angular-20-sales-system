export interface Sale {
  invoice: number;
  date: string;
  product: string;
  customer: string;
  price: number;
}

export interface DailySale {
  date: string;
  totalPrice: number;
  totalSales: number;
}

export interface MonthlySale {
  year: number;
  month: number;
  totalPrice: number;
  totalSales: number;
  date?: string;
}
