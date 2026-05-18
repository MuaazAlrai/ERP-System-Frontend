export interface InvoiceItem {
  productId: number;
  productName: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Invoice {
  id: number;

  invoiceNumber: string;
  invoiceDate: string;

  orderId: number;
  orderDate: string;

  customerId: number;
  customerName: string;
  customerPhone: string;

  items: InvoiceItem[];

  subTotal: number;
  tax: number;
  discount: number;
  grandTotal: number;
}