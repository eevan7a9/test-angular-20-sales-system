import { InvoiceStatus } from "../enums/Invoice";

export interface Invoice {
  id: number;
  date: Date | string;
  total: number;
  postalCode: string;
  customerId: number;
  status?: InvoiceStatus;
  products?: number[];
}
