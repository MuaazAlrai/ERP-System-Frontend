export interface Order {

  id: number;

  customerId: number;

  customerName: string;

  orderDate: string;

  items: OrderItem[];
}

export interface OrderItem {

  productId: number;

  productName: string;

  quantity: number;

  price: number;
}